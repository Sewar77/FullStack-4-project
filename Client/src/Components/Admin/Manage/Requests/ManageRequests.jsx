import { useEffect } from "react";
import { useRequests } from "../../../../Hooks/useRequests";

export default function ManageRequests() {
  const { requests, loading, error, getRequests } = useRequests();
  useEffect(() => {
    getRequests();
  }, []);
  console.log(requests);

  return <></>;
}
