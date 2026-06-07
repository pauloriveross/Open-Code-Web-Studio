import { spawn } from "node:child_process"
import { platform } from "node:process"

export interface NotifyInput {
  event: { type: string; message?: string; [k: string]: unknown }
  $?: unknown
}

export async function notify({ event }: NotifyInput): Promise<void> {
  const message = (event as { message?: string }).message
  if (!message) return

  const os = platform
  if (os === "win32") {
    notifyWindows(message)
  } else if (os === "darwin") {
    notifyMac(message)
  } else {
    notifyLinux(message)
  }
}

function notifyWindows(message: string): void {
  const safe = message.replace(/[`$"'\\]/g, "")
  const script = `
    [reflection.assembly]::loadwithpartialname('System.Windows.Forms') | Out-Null
    [reflection.assembly]::loadwithpartialname('System.Drawing') | Out-Null
    $n = New-Object System.Windows.Forms.NotifyIcon
    $n.Icon = [System.Drawing.SystemIcons]::Information
    $n.Visible = $true
    $n.ShowBalloonTip(5000, 'OpenCode Web Studio', ${JSON.stringify(safe)}, [System.Windows.Forms.ToolTipIcon]::Info)
    Start-Sleep -Milliseconds 5500
    $n.Dispose()
  `
  const child = spawn("powershell", ["-NoProfile", "-Command", script], { stdio: "ignore" })
  child.on("error", () => {
    // best-effort; not a hard failure
  })
}

function notifyMac(message: string): void {
  const safe = message.replace(/"/g, "'")
  const child = spawn("osascript", ["-e", `display notification "${safe}" with title "OpenCode Web Studio"`], {
    stdio: "ignore",
  })
  child.on("error", () => {})
}

function notifyLinux(message: string): void {
  const safe = message.replace(/"/g, "'")
  const child = spawn("notify-send", ["OpenCode Web Studio", safe], { stdio: "ignore" })
  child.on("error", () => {})
}
