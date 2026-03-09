"use client";

import MFEShell from '../../../components/MFEShell';

export default function BroadcastArchivePage() {
    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Broadcast — Archive</h1>
                <p className="page-subtitle">Past broadcasts and recordings</p>
            </div>
            <div className="page-content">
                <MFEShell url="http://localhost:3002/archive" appName="Broadcast Archive" />
            </div>
        </div>
    );
}
