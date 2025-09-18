import ClientJournal from "@/app/components/dashboard/ClientJournal";
import ZonesPieChart from "@/app/components/dashboard/ZonesPieChart";
import WeeklyZoneDistribution from "@/app/components/dashboard/WeeklyZoneDistribution";
import { getClientData } from "@/app/hooks/getClientData";
import { checkTrainerClientAccess } from "@/app/hooks/useTrainerClientAccess";
import { getUser } from "@/utils/server/getUser";

export default async function Page({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;
  const { user } = await getUser();
  const { hasAccess } = await checkTrainerClientAccess(user.id, userId);

  if (!hasAccess) {
    return <div>Error loading client data.</div>;
  }

  const clientData = await getClientData(userId);

  if (clientData.error) {
    return (
      <div className="p-4 text-red-500">
        Error loading client journal. Please try again later.
      </div>
    );
  }

  return (
    <div className="flex gap-6 pb-4">
      {/* Left panel - Journal */}
      <div className="flex-1">
        <ClientJournal userId={userId} initialData={clientData} />
      </div>

      {/* Right panel - Analytics */}
      <div className="flex-1 space-y-4">
        <div className="bg-white shadow overflow-hidden rounded-lg p-6 space-y-4">
          <h3 className="text-lg font-medium">Zones Distribution</h3>
          <ZonesPieChart triggers={clientData.triggersRes} />
        </div>
        <WeeklyZoneDistribution triggers={clientData.triggersRes} />
      </div>
    </div>
  );
}
