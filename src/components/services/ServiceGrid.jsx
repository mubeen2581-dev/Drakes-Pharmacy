import { getServices } from "../../api";
import { useAsync } from "../../hooks/useAsync";
import ServiceCard from "./ServiceCard";
import Spinner from "../ui/Spinner";
import ErrorNote from "../ui/ErrorNote";

export default function ServiceGrid() {
  const { data, loading, error } = useAsync(getServices);
  if (loading) return <Spinner label="Loading services" />;
  if (error) return <ErrorNote>We couldn't load our services just now.</ErrorNote>;
  return (
    <div className="cards">
      {data.map((s, i) => <ServiceCard key={s.slug} service={s} delay={i * 90} />)}
    </div>
  );
}
