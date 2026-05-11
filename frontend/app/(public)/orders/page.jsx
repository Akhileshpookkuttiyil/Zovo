'use client'
import PageTitle from "@/components/PageTitle"
import { useEffect } from "react";
import OrderItem from "@/components/OrderItem";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "@/lib/features/order/orderSlice";
import { useRouter } from "next/navigation";

export default function Orders() {
    const dispatch = useDispatch();
    const router = useRouter();
    const { list: orders, isLoading } = useSelector(state => state.order);
    const { isAuthenticated, isLoading: isAuthLoading } = useSelector(state => state.auth);

    useEffect(() => {
        if (!isAuthLoading && !isAuthenticated) {
            router.push('/');
            return;
        }
        if (isAuthenticated) {
            dispatch(fetchOrders());
        }
    }, [isAuthenticated, isAuthLoading, dispatch, router]);

    if (isAuthLoading || isLoading) {
        return <div className="min-h-[70vh] flex items-center justify-center">Loading orders...</div>
    }

    return (
        <div className="min-h-[70vh] mx-6">
            {orders.length > 0 ? (
                (
                    <div className="my-20 max-w-4xl mx-auto">
                        <PageTitle heading="My Orders" text={`Showing total ${orders.length} orders`} linkText={'Go to home'} />

                        <div className="mt-12 space-y-8">
                            {orders.map((order) => (
                                <OrderItem order={order} key={order.id} />
                            ))}
                        </div>
                    </div>
                )
            ) : (
                <div className="min-h-[80vh] mx-6 flex items-center justify-center text-slate-400">
                    <h1 className="text-2xl sm:text-4xl font-semibold">You have no orders</h1>
                </div>
            )}
        </div>
    )
}