// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { InstallHelp } from './InstallHelp'

afterEach(cleanup)
it('spiega come aggiungere la web app e trasferire i progressi esistenti', () => {
  render(<InstallHelp/>)
  fireEvent.click(screen.getByText('Aggiungi alla schermata Home'))
  expect(screen.getByText(/apri questo sito in Safari/)).toBeTruthy()
  expect(screen.getByText(/esporta prima un backup JSON/)).toBeTruthy()
  expect(screen.getByText(/i progressi dell’app e quelli di Safari sono separati/)).toBeTruthy()
})
