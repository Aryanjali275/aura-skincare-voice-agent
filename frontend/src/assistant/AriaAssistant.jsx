
import { useState, useEffect } from 'react'
import './AriaAssistant.css'
import vapi from './vapi'

function AriaAssistant({ onClose }) {
  const [status, setStatus] = useState('Idle')
  const [error, setError] = useState('')
  const [messages, setMessages] = useState([])

  useEffect(() => {
    const handleCallStart = () => {
      setStatus('Listening')
      setError('')
    }

    const handleCallEnd = () => {
      setStatus('Idle')
    }

    const handleMessage = (message) => {
      if (
        message.type === 'transcript' &&
        message.transcriptType === 'final'
      ) {
        setMessages(previous => [
          ...previous,
          {
            role: message.role,
            text: message.transcript
          }
        ])
      }
    }

    const handleError = (error) => {
      console.error('Vapi error:', error)
      setError('Unable to connect to Aria. Please try again.')
      setStatus('Idle')
    }

    vapi.on('call-start', handleCallStart)
    vapi.on('call-end', handleCallEnd)
    vapi.on('message', handleMessage)
    vapi.on('error', handleError)

    return () => {
      vapi.off('call-start', handleCallStart)
      vapi.off('call-end', handleCallEnd)
      vapi.off('message', handleMessage)
      vapi.off('error', handleError)
    }
  }, [])

  const startCall = async () => {
    setError('')
    setMessages([])

    try {
      const assistantId = import.meta.env.VITE_VAPI_ASSISTANT_ID

      if (!assistantId) {
        throw new Error('Assistant ID is missing.')
      }

      setStatus('Connecting')
      await vapi.start(assistantId)
    } catch (err) {
      console.error('Call start failed:', err)
      setError('Could not start the call. Check your Vapi settings and microphone permission.')
      setStatus('Idle')
    }
  }

  const endCall = async () => {
    await vapi.stop()
    setStatus('Idle')
  }

  return (
    <div className="aria-overlay">
      <div className="aria-window">
        <button className="aria-close" onClick={onClose}>×</button>

        <div className="aria-header">
          <span className="aria-symbol">✧</span>
          <p>AURA SKINCARE</p>
          <h2>Meet Aria</h2>
          <span>Your personal customer care assistant</span>
        </div>

        <div className="aria-avatar">✧</div>

        <h3>Hello, I'm Aria.</h3>

        <p className="aria-description">
          Welcome to Aura Skincare. I'm here to help you
          with your orders, deliveries, returns and more.
        </p>

        <div className="aria-status">
          <span className={`status-dot ${status !== 'Idle' ? 'active' : ''}`} />
          {status}
        </div>

        <div className="aria-transcript">
          <p className="transcript-label">CONVERSATION</p>

          {messages.length === 0 && (
            <div className="aria-message">
              <strong>ARIA</strong>
              <p>Start a call to begin speaking with me.</p>
            </div>
          )}

          {messages.map((message, index) => (
            <div className="aria-message" key={index}>
              <strong>{message.role === 'assistant' ? 'ARIA' : 'YOU'}</strong>
              <p>{message.text}</p>
            </div>
          ))}
        </div>

        {error && <p className="aria-error">{error}</p>}

        <div className="aria-controls">
          <button
            className="aria-start"
            onClick={startCall}
            disabled={status !== 'Idle'}
          >
            ✧ START CALL
          </button>

          <button className="aria-end" onClick={endCall}>
            END CALL
          </button>
        </div>

        <p className="aria-footer">A little luxury, a lot of care.</p>
      </div>
    </div>
  )
}

export default AriaAssistant
