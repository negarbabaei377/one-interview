import React from "react";
import Header from "@/layout/Header";
import Footer from "@/layout/Footer";

const Layout = ({children}: { children: React.ReactNode }) => {
    return (
        <div className="flex flex-col mx-auto items-center overflow-hidden">
            <Header/>
            <div className="container mx-auto">
                <main>
                    {children}
                </main>
            </div>
            <Footer/>
        </div>
    );
};

export default Layout;