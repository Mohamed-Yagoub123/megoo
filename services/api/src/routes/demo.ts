import { Router } from "express";

import { getDriver, getRider } from "../admin/registry.js";
import {
  acceptRide,
  addDriverFareOpinion,
  createRideRequest,
  getTrip,
  listTrips,
  riderChooseFare,
  RIDER_CHOSE_ORIGINAL_FARE,
  tripDetailToSummary,
} from "../admin/tripsStore.js";
import { estimatedTripMinutesFromDistanceKm } from "../pricing/demoEta.js";

export const demoRouter = Router();

const CITY_LABEL: Record<string, string> = {
  khartoum_metro: "Khartoum metro",
  khartoum: "Khartoum metro",
  omdurman: "Khartoum metro",
  bahri: "Khartoum metro",
};

demoRouter.post("/request-ride", (req, res) => {
  const body = req.body ?? {};
  const riderId = typeof body.riderId === "string" ? body.riderId.trim() : "";
  const pickupLabel =
    typeof body.pickupLabel === "string" && body.pickupLabel.trim()
      ? body.pickupLabel.trim()
      : "Pickup";
  const dropoffLabel =
    typeof body.dropoffLabel === "string" && body.dropoffLabel.trim()
      ? body.dropoffLabel.trim()
      : "Drop-off";
  const cityKey = typeof body.cityKey === "string" ? body.cityKey.trim().toLowerCase() : "";
  const cityFromBody =
    typeof body.city === "string" && body.city.trim() ? body.city.trim() : null;
  const city = CITY_LABEL[cityKey] ?? cityFromBody ?? "Khartoum metro";
  const fareRaw = body.fareSdg;
  const fareSdg =
    typeof fareRaw === "number"
      ? fareRaw
      : typeof fareRaw === "string"
        ? Number.parseFloat(fareRaw)
        : NaN;

  if (!riderId) {
    res.status(400).json({ error: "riderId_required" });
    return;
  }
  const rider = getRider(riderId);
  if (!rider) {
    res.status(404).json({ error: "unknown_rider" });
    return;
  }
  if (!Number.isFinite(fareSdg) || fareSdg < 0) {
    res.status(400).json({ error: "invalid_fare" });
    return;
  }

  const distRaw = body.distanceKm;
  const parsedDist =
    typeof distRaw === "number"
      ? distRaw
      : typeof distRaw === "string"
        ? Number.parseFloat(distRaw)
        : NaN;
  const distanceKmOpt = Number.isFinite(parsedDist) && parsedDist > 0 ? parsedDist : undefined;

  const trip = createRideRequest({
    riderId,
    riderName: rider.fullName,
    riderPhone: rider.phone,
    pickupLabel,
    dropoffLabel,
    city,
    fareSdg,
    distanceKm: distanceKmOpt,
  });
  res.status(201).json({ trip: tripDetailToSummary(trip) });
});

demoRouter.get("/open-rides", (_req, res) => {
  const rows = listTrips({ status: "requested", safetyOnly: false });
  const trips = rows.map((row) => {
    const d = getTrip(row.id);
    const distanceKm = row.distanceKm;
    return {
      ...row,
      riderQuotedFareSdg: d?.riderQuotedFareSdg ?? row.fareSdg,
      riderChosenOfferId: d?.riderChosenOfferId ?? null,
      driverFareOpinions: d?.driverFareOpinions ?? [],
      estimatedTripMinutes: estimatedTripMinutesFromDistanceKm(distanceKm),
    };
  });
  res.json({ trips });
});

demoRouter.get("/rides/:tripId", (req, res) => {
  const trip = getTrip(req.params.tripId);
  if (!trip) {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.json({
    trip: tripDetailToSummary(trip),
    estimatedTripMinutes: estimatedTripMinutesFromDistanceKm(trip.distanceKm),
  });
});

demoRouter.get("/rides/:tripId/negotiation", (req, res) => {
  const trip = getTrip(req.params.tripId);
  if (!trip || trip.status !== "requested") {
    res.status(404).json({ error: "not_found" });
    return;
  }
  res.json({
    tripId: trip.id,
    riderQuotedFareSdg: trip.riderQuotedFareSdg ?? trip.fareSdg,
    fareSdg: trip.fareSdg,
    riderChosenOfferId: trip.riderChosenOfferId ?? null,
    driverFareOpinions: trip.driverFareOpinions ?? [],
  });
});

demoRouter.post("/rides/:tripId/driver-price-opinion", (req, res) => {
  const tripId = req.params.tripId;
  const body = req.body ?? {};
  const driverId = typeof body.driverId === "string" ? body.driverId.trim() : "";
  const opinionKey = typeof body.opinionKey === "string" ? body.opinionKey.trim() : "";
  if (!driverId || !opinionKey) {
    res.status(400).json({ error: "driverId_and_opinionKey_required" });
    return;
  }
  const driver = getDriver(driverId);
  if (!driver) {
    res.status(404).json({ error: "unknown_driver" });
    return;
  }
  const updated = addDriverFareOpinion(tripId, driverId, driver.fullName, opinionKey);
  if (!updated) {
    res.status(409).json({ error: "invalid_opinion_or_trip" });
    return;
  }
  res.json({ trip: tripDetailToSummary(updated) });
});

demoRouter.post("/rides/:tripId/rider-choose-fare", (req, res) => {
  const tripId = req.params.tripId;
  const body = req.body ?? {};
  const riderId = typeof body.riderId === "string" ? body.riderId.trim() : "";
  const choice =
    typeof body.choice === "string"
      ? body.choice.trim()
      : typeof body.offerId === "string"
        ? body.offerId.trim()
        : "";
  if (!riderId || !choice) {
    res.status(400).json({ error: "riderId_and_choice_required" });
    return;
  }
  const resolvedChoice =
    choice === "ORIGINAL" || choice === RIDER_CHOSE_ORIGINAL_FARE ? RIDER_CHOSE_ORIGINAL_FARE : choice;
  const updated = riderChooseFare(tripId, riderId, resolvedChoice);
  if (!updated) {
    res.status(409).json({ error: "invalid_choice_or_trip" });
    return;
  }
  res.json({ trip: tripDetailToSummary(updated) });
});

demoRouter.post("/rides/:tripId/accept", (req, res) => {
  const tripId = req.params.tripId;
  const body = req.body ?? {};
  const driverId = typeof body.driverId === "string" ? body.driverId.trim() : "";
  if (!driverId) {
    res.status(400).json({ error: "driverId_required" });
    return;
  }
  const driver = getDriver(driverId);
  if (!driver) {
    res.status(404).json({ error: "unknown_driver" });
    return;
  }
  const snap = getTrip(tripId);
  const updated = acceptRide(tripId, driverId, driver.fullName);
  if (!updated) {
    if (snap?.status === "requested" && (snap.riderChosenOfferId === null || snap.riderChosenOfferId === undefined)) {
      res.status(409).json({ error: "rider_must_choose_fare" });
      return;
    }
    res.status(409).json({ error: "trip_not_open" });
    return;
  }
  res.json({ trip: tripDetailToSummary(updated) });
});
