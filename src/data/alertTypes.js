import { CloudRain, Thermometer, Sun, CloudLightning } from 'lucide-react'

export const alertTypes = {
  flood: { label: 'Flood', Icon: CloudRain },
  heat: { label: 'Heat', Icon: Thermometer },
  drought: { label: 'Drought', Icon: Sun },
  storm: { label: 'Storm', Icon: CloudLightning },
}