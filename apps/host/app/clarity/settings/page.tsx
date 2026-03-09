"use client";

import MFEShell from '../../../components/MFEShell';

export default function ClaritySettingsPage() {
    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Clarity — Settings</h1>
                <p className="page-subtitle">Configure Clarity application preferences</p>
            </div>
            <div className="page-content">
                <MFEShell url="http://localhost:3001/settings" appName="Clarity Settings" />
            </div>
        </div>
    );
}
