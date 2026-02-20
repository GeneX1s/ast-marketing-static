import { fetchPengajuan, fetchStaff } from "@/lib/data";
import SubmissionTable from "@/components/pengajuan/SubmissionTable";

export default async function PengajuanPage() {
    const submissions = await fetchPengajuan();
    const staffList = await fetchStaff();

    return (
        <SubmissionTable
            initialSubmissions={submissions}
            userList={staffList}
        />
    );
}
