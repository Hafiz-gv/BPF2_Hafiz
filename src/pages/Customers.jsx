import PageHeader from "../components/PageHeader";

export default function Customers() {

    const customersData = [
        { id: 1, name: "Andi", email: "andi@mail.com", phone: "081234567001" },
        { id: 2, name: "Budi", email: "budi@mail.com", phone: "081234567002" },
        { id: 3, name: "Citra", email: "citra@mail.com", phone: "081234567003" },
        { id: 4, name: "Dewi", email: "dewi@mail.com", phone: "081234567004" },
        { id: 5, name: "Eka", email: "eka@mail.com", phone: "081234567005" },
        { id: 6, name: "Fajar", email: "fajar@mail.com", phone: "081234567006" },
        { id: 7, name: "Gina", email: "gina@mail.com", phone: "081234567007" },
        { id: 8, name: "Hadi", email: "hadi@mail.com", phone: "081234567008" },
        { id: 9, name: "Intan", email: "intan@mail.com", phone: "081234567009" },
        { id: 10, name: "Joko", email: "joko@mail.com", phone: "081234567010" },
        { id: 11, name: "Kiki", email: "kiki@mail.com", phone: "081234567011" },
        { id: 12, name: "Lina", email: "lina@mail.com", phone: "081234567012" },
        { id: 13, name: "Maya", email: "maya@mail.com", phone: "081234567013" },
        { id: 14, name: "Nanda", email: "nanda@mail.com", phone: "081234567014" },
        { id: 15, name: "Oki", email: "oki@mail.com", phone: "081234567015" }
    ];

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <PageHeader title="Customers" />

            <div className="mt-6 bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-4 border-b">
                    <h2 className="text-lg font-semibold">Customer List</h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                            <tr>
                                <th className="px-6 py-3">ID</th>
                                <th className="px-6 py-3 text-left">Name</th>
                                <th className="px-6 py-3 text-left">Email</th>
                                <th className="px-6 py-3 text-left">Phone</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {customersData.map(c => (
                                <tr key={c.id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-3 font-medium">{c.id}</td>
                                    <td className="px-6 py-3">{c.name}</td>
                                    <td className="px-6 py-3 text-gray-500">{c.email}</td>
                                    <td className="px-6 py-3">{c.phone}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}