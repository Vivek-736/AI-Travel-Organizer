import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-[85vh] flex items-center justify-center">
            <div>
                {children}
            </div>
        </div>
    );
};

export default AuthLayout;
