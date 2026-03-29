import { useState } from 'react'
import './Calculator.css'

const BUTTONS = [
  ['AC', '+/-', '%', '÷'],
  ['7',  '8',   '9', '×'],
  ['4',  '5',   '6', '−'],
  ['1',  '2',   '3', '+'],
  ['0',  '',    '.', '='],
]

const OPS = ['+', '−', '×', '÷']

function compute(a, b, op) {
  switch (op) {
    case '+': return a + b
    case '−': return a - b
    case '×': return a * b
    case '÷': return b === 0 ? 'Error' : a / b
    default:  return b
  }
}

export default function Calculator() {
  const [current,  setCurrent]  = useState('0')
  const [prev,     setPrev]     = useState('')
  const [operator, setOperator] = useState('')
  const [justEq,   setJustEq]   = useState(false)

  const expression = prev && operator ? `${prev} ${operator}` : ''

  function handleBtn(val) {
    if (val === '') return

    if (val === 'AC') {
      setCurrent('0'); setPrev(''); setOperator(''); setJustEq(false)
      return
    }

    if (val === '+/-') {
      setCurrent(prev => prev.startsWith('-') ? prev.slice(1) : '-' + prev)
      return
    }

    if (val === '%') {
      setCurrent(v => String(parseFloat(v) / 100))
      return
    }

    if (OPS.includes(val)) {
      if (prev && operator && !justEq) {
        const result = compute(parseFloat(prev), parseFloat(current), operator)
        const res = typeof result === 'number' && !Number.isInteger(result)
          ? parseFloat(result.toFixed(10))
          : result
        setCurrent(String(res))
        setPrev(String(res))
      } else {
        setPrev(current)
      }
      setOperator(val)
      setJustEq(false)
      return
    }

    if (val === '=') {
      if (prev && operator) {
        const result = compute(parseFloat(prev), parseFloat(current), operator)
        const res = typeof result === 'number' && !Number.isInteger(result)
          ? parseFloat(result.toFixed(10))
          : result
        setCurrent(String(res))
        setPrev('')
        setOperator('')
        setJustEq(true)
      }
      return
    }

    if (val === '.') {
      if (justEq) { setCurrent('0.'); setJustEq(false); return }
      if (!current.includes('.')) setCurrent(c => c + '.')
      return
    }

    // digit
    if (current === '0' || justEq) {
      setCurrent(val)
      setJustEq(false)
    } else {
      setCurrent(c => c + val)
    }
  }

  function btnClass(val) {
    if (val === '=')              return 'calc-btn eq'
    if (OPS.includes(val))        return 'calc-btn op'
    if (['AC','+/-','%'].includes(val)) return 'calc-btn fn'
    if (val === '0')              return 'calc-btn zero'
    return 'calc-btn'
  }

  return (
    <div className="calc-wrap">
      <div className="calc-display">
        <div className="calc-expr">{expression || '\u00a0'}</div>
        <div className="calc-current">{current}</div>
      </div>
      <div className="calc-grid">
        {BUTTONS.flat().map((val, i) => (
          <button
            key={i}
            className={btnClass(val)}
            onClick={() => handleBtn(val)}
            disabled={val === ''}
          >
            {val}
          </button>
        ))}
      </div>
    </div>
  )
}
