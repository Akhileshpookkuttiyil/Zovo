'use client'
import dynamic from 'next/dynamic'
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";

const Navbar = dynamic(() => import('@/components/Navbar'), { ssr: false })

export default function PublicLayout({ children }) {

    return (
        <>
            <Banner />
            <Navbar />
            {children}
            <Footer />
        </>
    );
}
