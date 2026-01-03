export default function ActivityItem({ activity }) {
  return (
    <div>
      <p>{activity.description}</p>
      <small>{new Date(activity.timestamp).toLocaleString()}</small>
    </div>
  );
}
