import { useEffect, useState } from "react";
import api from "../api/axios";
import ActivityItem from "../components/ActivityItem";
import "../styles/activity.css";

export default function ActivityHistory() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    api.get("/activities")
      .then(res => setActivities(res.data.reverse()));
  }, []);

  return (
    <div className="activity">
      {activities.map((a, i) => <ActivityItem key={i} activity={a} />)}
    </div>
  );
}
