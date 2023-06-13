async function getUnitInfo(unit) {
    // Print information about the unit
    var text = "<div><b>" + unit.getName() + "</b>"; // Get unit name
    var icon = unit.getIconUrl(32); // Get unit Icon URL
    if (icon)
        text = "<img class='icon' src='" + icon + "' alt='icon'/>" + text; // Add icon to message
    var pos = unit.getPosition(); // Get unit position

    if (pos) {
        // Check if position data exists
        var time = wialon.util.DateTime.formatTime(pos.t);
        text +=
            "<br/>" + // Add unit name
            "<b>Last message:</b> " +
            time +
            "<br/>" + // Add last message time
            "<b>Position:</b> " +
            pos.x +
            ", " +
            pos.y +
            "<br/>" + // Add info about unit position
            "<b>Speed:</b> " +
            pos.s; // Add info about unit speed
        try {
            // Find unit location using coordinates asynchronously
            var location = await new Promise((resolve, reject) => {
                wialon.util.Gis.getLocations(
                    [{ lon: pos.x, lat: pos.y }],
                    function (code, address) {
                        if (code) {
                            reject(wialon.core.Errors.getErrorText(code));
                        } else {
                            resolve(address);
                        }
                    }
                );
            });

            // Update the message with the location information
            text += "<br/><b>Location of unit: </b>" + location + "</div>";
        } catch (error) {
            console.log("Error finding location: ", error);
        }
    } else {
        text += "<br/><b>No position data available.</b></div>";
    }

    return text + updateETA({ lng: pos.x, lat: pos.y, speed: pos.s });
}

function updateETA(position) {
    let eta = ""; // Initialize eta variable

    for (const feature of geojson.features) {
        // Calculate the ETA using the Haversine formula
        const lat1 = position.lat;
        const lon1 = position.lng;
        const lat2 = feature.geometry.coordinates[1];
        const lon2 = feature.geometry.coordinates[0];
        const R = 6371; // Radius of the Earth in km
        const dLat = ((lat2 - lat1) * Math.PI) / 180; // Convert to radians
        const dLon = ((lon2 - lon1) * Math.PI) / 180; // Convert to radians
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos((lat1 * Math.PI) / 180) *
            Math.cos((lat2 * Math.PI) / 180) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c; // Distance in km

        let etaMinutes = 0;
        if (distance !== 0 && position.speed !== 0) {
            const etaHours = distance / position.speed; // ETA in hours
            etaMinutes = Math.round(etaHours * 60); // Rounded ETA in minutes
        }

        // Append the ETA data to the eta variable
        eta +=
            `<b>ETA ${feature.properties.title}:</b> ` +
            `${etaMinutes} minutes<br/>`;
    }

    return eta; // Return the eta variable with all the data
}