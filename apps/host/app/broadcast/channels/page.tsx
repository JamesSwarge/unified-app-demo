"use client";

import MFEShell from '../../../components/MFEShell';

export default function BroadcastChannelsPage() {
    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Broadcast — Channels</h1>
                <p className="page-subtitle">Manage your broadcast channels</p>
            </div>
            <div className="page-content">
                <MFEShell url="http://localhost:3002/channels" appName="Broadcast Channels" />
            </div>
        </div>
    );
}
