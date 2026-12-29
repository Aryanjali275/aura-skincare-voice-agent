
import './ManagerPanel.css'

function ManagerPanel({ settings, onSettingsChange }) {

  const updateSetting = (key, value) => {
    onSettingsChange(previous => ({
      ...previous,
      [key]: value
    }))
  }

  const resetSettings = () => {
    onSettingsChange({
      tone: 'Friendly',
      speed: 1,
      language: 'Auto',
      responseLength: 'Short',
      customInstructions: ''
    })
  }

  return (
    <div className="manager-panel">
      <h2>Aria Control Panel</h2>
      <p>Manage how Aria interacts with customers.</p>

      <label>Tone</label>
      <select
        value={settings.tone}
        onChange={e => updateSetting('tone', e.target.value)}
      >
        <option>Friendly</option>
        <option>Formal</option>
        <option>Empathetic</option>
      </select>

      <label>Speaking Speed: {settings.speed.toFixed(1)}x</label>
      <input
        type="range"
        min="0.7"
        max="1.3"
        step="0.1"
        value={settings.speed}
        onChange={e => updateSetting('speed', Number(e.target.value))}
      />

      <label>Language</label>
      <select
        value={settings.language}
        onChange={e => updateSetting('language', e.target.value)}
      >
        <option>Auto</option>
        <option>English</option>
        <option>Hindi</option>
        <option>Hinglish</option>
      </select>

      <label>Response Length</label>
      <select
        value={settings.responseLength}
        onChange={e => updateSetting('responseLength', e.target.value)}
      >
        <option>Short</option>
        <option>Detailed</option>
      </select>

      <label>Custom Instructions</label>
      <textarea
        value={settings.customInstructions}
        onChange={e => updateSetting('customInstructions', e.target.value)}
        placeholder="Add instructions for Aria..."
      />

      <button onClick={resetSettings}>
        Reset Settings
      </button>
    </div>
  )
}

export default ManagerPanel
