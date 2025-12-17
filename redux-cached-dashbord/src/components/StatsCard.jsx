import { useGetUsersQuery } from "../features/api/apiSlice";

const StatsCard = () => {
  const { data, isLoading } = useGetUsersQuery();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h3>Total Users</h3>
      <p>{data.length}</p>
    </div>
  );
};

export default StatsCard;
