import { useRef, useState } from "react"

enum Operator {
  add = '+',
  subtract = '-',
  multiply = 'x',
  divide = '÷'
}

const calculate = (num1: string, num2: string, operator: Operator): number => {
  const a = parseFloat(num1)
  const b = parseFloat(num2)
  
  switch (operator) {
    case Operator.add:
      return a + b
    case Operator.subtract:
      return a - b
    case Operator.multiply:
      return a * b
    case Operator.divide:
      return a / b
    default:
      return 0
  }
}

export const useCalculator = () => {
  const [formula, setFormula] = useState('') // Fórmula visual completa
  const [number, setNumber] = useState('0') // Número actual siendo ingresado
  const [result, setResult] = useState('') // Resultado de la operación
  const [previousNumber, setPreviousNumber] = useState('0')
  const [isNewNumber, setIsNewNumber] = useState(true) // Para saber si empezar número nuevo
  
  const lastOperator = useRef<Operator | null>(null)
  
  const buildNumber = (numberString: string) => {
    // Si acabamos de presionar un operador, empezar número nuevo
    if (isNewNumber) {
      setNumber(numberString)
      setIsNewNumber(false)
      return
    }
    
    // Si es el primer número y el estado actual es '0', reemplazarlo
    if (number === '0' && numberString !== '.') {
      setNumber(numberString)
      return
    }
    
    // Evitar múltiples puntos decimales
    if (numberString === '.' && number.includes('.')) {
      return
    }
    
    // Limitar decimales a máximo 2 dígitos
    if (number.includes('.') && number.split('.')[1]?.length >= 2 && numberString !== '.') {
      return
    }
    
    const newNumber = number + numberString
    setNumber(newNumber)
  }

  const handleNumber = (numberString: string) => {
    buildNumber(numberString)
  }

  const handleOperator = (operator: Operator) => {
    // Si ya hay un operador pendiente, calcular primero
    if (lastOperator.current && previousNumber !== '0' && !isNewNumber) {
      const calculatedResult = calculate(previousNumber, number, lastOperator.current)
      
      // Actualizar la fórmula con el resultado parcial
      setFormula(`${calculatedResult} ${operator} `)
      setResult(calculatedResult.toString())
      setPreviousNumber(calculatedResult.toString())
      setNumber(calculatedResult.toString())
    } else {
      // Primera operación o continuando
      if (formula === '' || lastOperator.current === null) {
        // Primera operación
        setFormula(`${number} ${operator} `)
        setPreviousNumber(number)
      } else {
        // Cambiar operador sin calcular
        const currentFormula = formula.slice(0, -3) // Remover último operador
        setFormula(`${currentFormula} ${operator} `)
      }
    }
    
    lastOperator.current = operator
    setIsNewNumber(true)
    setResult('') // Limpiar resultado hasta que se complete la operación
  }

  const handleEqual = () => {
    if (lastOperator.current && previousNumber !== '0' && !isNewNumber) {
      const calculatedResult = calculate(previousNumber, number, lastOperator.current)
      
      // Reiniciar la fórmula y mostrar solo el resultado
      setFormula('')
      setResult(calculatedResult.toString())
      setNumber(calculatedResult.toString())
      setPreviousNumber('0')
      lastOperator.current = null
      setIsNewNumber(true)
    }
  } 

  const handleClear = () => {
    setFormula('')
    setNumber('0')
    setResult('')
    setPreviousNumber('0')
    lastOperator.current = null
    setIsNewNumber(true)
  }

  const handleDelete = () => {
    if (isNewNumber || number.length === 1 || number === '0') {
      setNumber('0')
    } else {
      const newNumber = number.slice(0, -1)
      setNumber(newNumber === '' ? '0' : newNumber)
    }
  }

  const handleToggleSign = () => {
    if (number === '0') {
      return // No cambiar signo de cero
    }
    
    let newNumber: string
    if (number.startsWith('-')) {
      // Si es negativo, hacerlo positivo
      newNumber = number.slice(1)
    } else {
      // Si es positivo, hacerlo negativo
      newNumber = '-' + number
    }
    
    setNumber(newNumber)
    
    // Si hay un resultado mostrado y no estamos en medio de una operación
    if (result !== '' && isNewNumber) {
      setResult(newNumber)
    }
  }

  // Actualizar fórmula cuando se está ingresando un número después de un operador
  const displayFormula = () => {
    if (formula === '') {
      return number === '0' ? '' : number
    }
    
    if (isNewNumber || number === '0') {
      return formula
    }
    
    // Si estamos ingresando un número después de un operador
    return formula + number
  }

  return {
    formula: displayFormula(),
    number,
    result,
    previousNumber,
    buildNumber,
    handleNumber,
    handleOperator,
    handleEqual,
    handleClear,
    handleDelete,
    handleToggleSign,
    // Exportar el enum para uso externo
    Operator
  }
}