import { useEffect, useState } from 'react'

function clampDate(date, referenceDay) {
  const result = new Date(date)
  const lastDay = new Date(
    result.getFullYear(),
    result.getMonth() + 1,
    0,
  ).getDate()

  result.setDate(Math.min(referenceDay, lastDay))
  return result
}

function addYears(date, amount) {
  const result = new Date(date)
  const referenceDay = result.getDate()

  result.setDate(1)
  result.setFullYear(result.getFullYear() + amount)

  return clampDate(result, referenceDay)
}

function addMonths(date, amount) {
  const result = new Date(date)
  const referenceDay = result.getDate()

  result.setDate(1)
  result.setMonth(result.getMonth() + amount)

  return clampDate(result, referenceDay)
}

function getDifferenceParts(startDate, endDate) {
  let cursor = new Date(startDate)
  let years = 0
  let months = 0

  while (addYears(cursor, 1) <= endDate) {
    cursor = addYears(cursor, 1)
    years += 1
  }

  while (addMonths(cursor, 1) <= endDate) {
    cursor = addMonths(cursor, 1)
    months += 1
  }

  const remainingMs = endDate.getTime() - cursor.getTime()
  const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000))
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return { years, months, days, hours, minutes, seconds }
}

function getTimerState(referenceDate) {
  const now = new Date()
  const targetDate = new Date(referenceDate)
  const isFuture = now < targetDate
  const from = isFuture ? now : targetDate
  const to = isFuture ? targetDate : now

  return {
    mode: isFuture ? 'until' : 'since',
    targetDate,
    ...getDifferenceParts(from, to),
  }
}

function useRelationshipTimer(referenceDate) {
  const [timer, setTimer] = useState(() => getTimerState(referenceDate))

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTimer(getTimerState(referenceDate))
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [referenceDate])

  return timer
}

export default useRelationshipTimer
