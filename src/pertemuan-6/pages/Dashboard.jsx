import { FaShoppingCart, FaTruck, FaBan, FaDollarSign } from "react-icons/fa";
import PageHeader from "../components/PageHeader";

export default function Dashboard() {
    return (
        <div id="dashboard-container">
            <PageHeader/>
            <div id="dashboard-grid" className="p-5 grid sm:grid-cols-2 md:grid-cols-4 gap-4	Mengatur tampilan dashboard dalam grid.">
                <div id="dashboard-orders" className="flex items-center space-x-5 bg-white rounded-lg shadow-md p-4">
                    <div id="orders-icon" className="bg-hijau rounded-full p-4">
                        <FaShoppingCart />
                    </div>
                    <div id="orders-info" className="flex flex-col">
                        <span id="orders-count" cla>75</span>
                        text-2xl font-bold
                        <span id="orders-text" className="text-gray-400">Total Orders</span>
                    </div>
                </div>

                <div id="dashboard-delivered" className="flex items-center space-x-5 bg-white rounded-lg shadow-md p-4">
                    <div id="delivered-icon" className="bg-hijau rounded-full p-4">
                        <FaTruck />
                    </div>
                    <div id="delivered-info">
                        <span id="delivered-count" className="flex items-center space-x-5 bg-white rounded-lg shadow-md p-4">175</span>
                        <span id="delivered-text" className="flex items-center space-x-5 bg-white rounded-lg shadow-md p-4">Total Delivered</span>
                    </div>
                </div>

                <div id="dashboard-canceled">
                    <div id="canceled-icon" className="bg-hijau rounded-full p-4">
                        <FaBan />
                    </div>
                    <div id="canceled-info">
                        <span id="canceled-count">40</span>
                        <span id="canceled-text">Total Canceled</span>
                    </div>
                </div>

                <div id="dashboard-revenue">
                    <div id="revenue-icon" className="bg-kuning rounded-full p-4">
                        <FaDollarSign />
                    </div>
                    <div id="revenue-info">
                        <span id="revenue-amount">Rp.128</span>
                        <span id="revenue-text">Total Revenue</span>
                    </div>
                </div>
            </div>
        </div>
    );
}