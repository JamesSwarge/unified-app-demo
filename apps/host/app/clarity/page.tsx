"use client";

import MFEShell from '../../components/MFEShell';

export default function ClarityPage() {
    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Clarity</h1>
                <p className="page-subtitle">Data analysis and task management</p>
            </div>
            <div className="page-content">
                <MFEShell url="http://localhost:3001" appName="Clarity" />
            </div>
        </div>
    );
}
