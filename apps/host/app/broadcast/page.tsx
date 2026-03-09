"use client";

import MFEShell from '../../components/MFEShell';

export default function BroadcastPage() {
    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Broadcast</h1>
                <p className="page-subtitle">Live streaming and broadcast center</p>
            </div>
            <div className="page-content">
                <MFEShell url="http://localhost:3002" appName="Broadcast" />
            </div>
        </div>
    );
}
