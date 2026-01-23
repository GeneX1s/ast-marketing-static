import DashboardLayout from "./(dashboard)/layout";
import HomePage from "./(dashboard)/page";

export default function ProxyHome() {
    return (
        <DashboardLayout>
            <HomePage />
        </DashboardLayout>
    );
}
