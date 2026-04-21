import React from 'react';
export default function LaunchCard({ launch }) {
  return (
    <div className="card">
      <h3>{launch.mission_name}</h3>
      <p>Flight #{launch.flight_number} | {launch.launch_year}</p>
      <p>
        Rocket: {launch.rocket.rocket_name} ({launch.rocket.rocket_type})
      </p>
      <p>Launch Site: {launch.launch_site.site_name}</p>
    </div>
  );
}
