"use client";

import MFEShell from '../../../components/MFEShell';

export default function ClarityReportsPage() {
    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Clarity — Reports</h1>
                <p className="page-subtitle">Analytics and reporting dashboard</p>
            </div>
            <div className="page-content">
                <MFEShell url="http://localhost:3001/reports" appName="Clarity Reports" />
            </div>
        </div>
    );
}
