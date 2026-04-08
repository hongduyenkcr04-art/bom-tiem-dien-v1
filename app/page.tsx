'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePumpData } from '@/hooks/use-pump-data'
import { MedicalHeader } from '@/components/pump/medical-header'
import { MonitoringPanel } from '@/components/pump/monitoring-panel'
import { ControlPanel } from '@/components/pump/control-panel'
import { ConfigurationDialog } from '@/components/pump/configuration-dialog'
import { ConnectionDialog } from '@/components/pump/connection-dialog'
import { Play, Wifi } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function PumpDashboard() {
  const [showControls, setShowControls] = useState(false)
  const [showConfig, setShowConfig] = useState(false)
  const [showConnection, setShowConnection] = useState(false)
  
  const {
    status,
    history,
    isConnected,
    isDemo,
    baseUrl,
    saveConfig,
    prepare,
    start,
    pause,
    resume,
    stop,
    rehome,
    resetAlarm,
    testConnection,
    connectToESP32,
    disconnectESP32,
  } = usePumpData()

  return (
    <div className="min-h-screen">
      {/* Header */}
      <MedicalHeader
        status={status}
        isConnected={isConnected}
        isDemo={isDemo}
        onSettingsClick={() => setShowConnection(true)}
      />

      {/* Demo Mode Banner */}
      <div className="bg-primary/10 border-b border-primary/20 px-4 py-2">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wifi className="h-4 w-4 text-primary" />
            <span className="text-xs text-muted-foreground">
              {isConnected ? 'Da ket noi ESP32' : 'Che do demo - Du lieu mo phong'}
            </span>
          </div>
          <Link href="/demo">
            <Button size="sm" variant="outline" className="h-7 text-xs gap-1.5 border-primary/30 text-primary hover:bg-primary/10">
              <Play className="h-3 w-3" />
              Mo phong doc lap
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Content - Two Panel Layout */}
      <main className="px-4 pb-6 pt-4">
        <div className="grid gap-4 lg:grid-cols-2 max-w-5xl mx-auto">
          {/* Left Panel - Monitoring View */}
          <MonitoringPanel
            status={status}
            history={history}
            onControlClick={() => setShowConfig(true)}
          />

          {/* Right Panel - Control View */}
          <ControlPanel
            status={status}
            history={history}
            onStart={start}
            onPause={pause}
            onResume={resume}
            onStop={stop}
            onRehome={rehome}
            onResetAlarm={resetAlarm}
            onBack={() => setShowConfig(true)}
          />
        </div>
      </main>

      {/* Configuration Dialog */}
      <ConfigurationDialog
        isOpen={showConfig}
        onClose={() => setShowConfig(false)}
        status={status}
        onSaveConfig={saveConfig}
        onPrepare={prepare}
      />

      {/* Connection Dialog */}
      <ConnectionDialog
        isOpen={showConnection}
        onClose={() => setShowConnection(false)}
        baseUrl={baseUrl}
        isConnected={isConnected}
        isDemo={isDemo}
        onConnect={connectToESP32}
        onDisconnect={disconnectESP32}
        onTest={testConnection}
      />
    </div>
  )
}
