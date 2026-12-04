const pickupService = require("../services/pickup.service");

/*
|--------------------------------------------------------------------------
| CREATE PICKUP
|--------------------------------------------------------------------------
| POST /api/pickups
| Protected route
*/
async function createPickup(req, res, next) {
  try {
    const {
      item,
      category,
      weight,
      location,
      address,
      pickupDate,
      pickupTime,
      notes,
    } = req.body;

    // Validate required fields
    if (
      !item ||
      !category ||
      weight === undefined ||
      !location ||
      !address ||
      !pickupDate ||
      !pickupTime
    ) {
      return res.status(400).json({
        success: false,
        message:
          "All required pickup fields must be provided.",
      });
    }

    // Validate weight
    const parsedWeight = Number(weight);

    if (
      Number.isNaN(parsedWeight) ||
      parsedWeight <= 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Weight must be a valid number greater than 0.",
      });
    }

    /*
     * req.user comes from authenticate middleware.
     *
     * Example:
     * req.user._id
     * req.user.name
     * req.user.email
     * req.user.role
     */

    const pickup = await pickupService.createPickup({
      user: req.user._id,

      item: item.trim(),

      category,

      weight: parsedWeight,

      location: location.trim(),

      address: address.trim(),

      pickupDate,

      pickupTime,

      notes: notes
        ? notes.trim()
        : "",
    });

    return res.status(201).json({
      success: true,
      message:
        "Pickup request created successfully.",

      data: pickup,
    });
  } catch (error) {
    next(error);
  }
}


/*
|--------------------------------------------------------------------------
| GET PICKUPS
|--------------------------------------------------------------------------
| GET /api/pickups
| Protected route
|
| USER:
|   Gets only their own pickups.
|
| ADMIN / RECYCLER / COLLECTOR:
|   Gets all pickups.
*/
async function getPickups(req, res, next) {
  try {
    let pickups;

    const operationalRoles = [
      "ADMIN",
      "RECYCLER",
      "COLLECTOR",
    ];

    const isOperationalUser =
      operationalRoles.includes(
        req.user.role
      );

    if (isOperationalUser) {
      pickups =
        await pickupService.getAllPickups();
    } else {
      pickups =
        await pickupService.getUserPickups(
          req.user._id
        );
    }

    return res.status(200).json({
      success: true,
      count: pickups.length,
      data: pickups,
    });
  } catch (error) {
    next(error);
  }
}


/*
|--------------------------------------------------------------------------
| GET SINGLE PICKUP
|--------------------------------------------------------------------------
| GET /api/pickups/:id
| Protected route
*/
async function getPickup(req, res, next) {
  try {
    const pickup =
      await pickupService.getPickupById(
        req.params.id
      );

    if (!pickup) {
      return res.status(404).json({
        success: false,
        message: "Pickup not found.",
      });
    }

    /*
     * Normal users can only access
     * their own pickup.
     */

    const operationalRoles = [
      "ADMIN",
      "RECYCLER",
      "COLLECTOR",
    ];

    const isOperationalUser =
      operationalRoles.includes(
        req.user.role
      );

    if (
      !isOperationalUser &&
      pickup.user &&
      pickup.user.toString() !==
        req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You do not have permission to view this pickup.",
      });
    }

    return res.status(200).json({
      success: true,
      data: pickup,
    });
  } catch (error) {
    next(error);
  }
}


/*
|--------------------------------------------------------------------------
| UPDATE PICKUP STATUS
|--------------------------------------------------------------------------
| PATCH /api/pickups/:id/status
|
| Allowed:
| ADMIN
| COLLECTOR
| RECYCLER
*/
async function updateStatus(req, res, next) {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "PENDING",
      "SCHEDULED",
      "ASSIGNED",
      "PICKED_UP",
      "COMPLETED",
      "CANCELLED",
    ];

    if (
      !allowedStatuses.includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid pickup status.",
      });
    }

    const pickup =
      await pickupService.updatePickupStatus(
        req.params.id,
        status
      );

    if (!pickup) {
      return res.status(404).json({
        success: false,
        message: "Pickup not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "Pickup status updated successfully.",
      data: pickup,
    });
  } catch (error) {
    next(error);
  }
}


/*
|--------------------------------------------------------------------------
| DELETE PICKUP
|--------------------------------------------------------------------------
| DELETE /api/pickups/:id
|
| ADMIN ONLY
*/
async function deletePickup(req, res, next) {
  try {
    const pickup =
      await pickupService.deletePickup(
        req.params.id
      );

    if (!pickup) {
      return res.status(404).json({
        success: false,
        message: "Pickup not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "Pickup deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
}


module.exports = {
  createPickup,
  getPickups,
  getPickup,
  updateStatus,
  deletePickup,
};