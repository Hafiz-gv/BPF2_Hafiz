import PageHeader from "../components/PageHeader";

export default function Orders() {

    const ordersData = [
        { id: 1, customer: "Andi", status: "Delivered", total: 120000 },
        { id: 2, customer: "Budi", status: "Pending", total: 90000 },
        { id: 3, customer: "Citra", status: "Canceled", total: 50000 },
        { id: 4, customer: "Dewi", status: "Delivered", total: 200000 },
        { id: 5, customer: "Eka", status: "Pending", total: 75000 },
        { id: 6, customer: "Fajar", status: "Delivered", total: 130000 },
        { id: 7, customer: "Gina", status: "Canceled", total: 40000 },
        { id: 8, customer: "Hadi", status: "Delivered", total: 160000 },
        { id: 9, customer: "Intan", status: "Pending", total: 110000 },
        { id: 10, customer: "Joko", status: "Delivered", total: 95000 },
        { id: 11, customer: "Kiki", status: "Canceled", total: 60000 },
        { id: 12, customer: "Lina", status: "Delivered", total: 175000 },
        { id: 13, customer: "Maya", status: "Pending", total: 80000 },
        { id: 14, customer: "Nanda", status: "Delivered", total: 140000 },
        { id: 15, customer: "Oki", status: "Canceled", total: 45000 }
    ];

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <PageHeader title="Orders" />

            <div className="mt-6 bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-4 border-b">
                    <h2 className="text-lg font-semibold">Order List</h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                            <tr>
                                <th className="px-6 py-3 text-left">ID</th>
                                <th className="px-6 py-3 text-left">Customer</th>
                                <th className="px-6 py-3 text-left">Status</th>
                                <th className="px-6 py-3 text-left">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {ordersData.map(order => (
                                <tr key={order.id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-3 font-medium">{order.id}</td>
                                    <td className="px-6 py-3">{order.customer}</td>
                                    <td className="px-6 py-3">
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                            ${order.status === "Delivered" && "bg-green-100 text-green-600"}
                                            ${order.status === "Pending" && "bg-yellow-100 text-yellow-600"}
                                            ${order.status === "Canceled" && "bg-red-100 text-red-600"}
                                        `}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-3 font-semibold">
                                        Rp {order.total.toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}