import { getSettings } from '@/lib/data/settings'
import { wheelAvailable } from '@/lib/wheel'
import { PrizeWheel } from './prize-wheel'

/** Server side of the wheel: only the prize texts go to the browser, never the chances. */
export async function Wheel() {
  const settings = await getSettings()
  if (!wheelAvailable(settings)) return null
  return <PrizeWheel slices={settings.wheel_slices.map((s) => s.label)} />
}
