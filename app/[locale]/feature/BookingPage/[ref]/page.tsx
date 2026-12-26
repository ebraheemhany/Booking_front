import { BookingDetails } from "@/component_items/booking/BookingDetails";
import { PersistedGate } from "@/store/PersistedGate";

interface Props {
  params: Promise<{ ref: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function Page({ params, searchParams }: Props) {
  const [{ ref }, query] = await Promise.all([params, searchParams]);

  return (
    <PersistedGate>
      <BookingDetails
        bookingRef={ref}
        isNew={query.new === "1"}
        printOnOpen={query.print === "1"}
      />
    </PersistedGate>
  );
}
