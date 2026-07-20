import {AMS1117_3_3 as VolageRegulator} from "./imports/c6186"
import {TYPE_C_31_M_12 as UsbC} from "./imports/c165948"
export default () => (
  <board width="50mm" height="50mm">
      <VolageRegulator name="V1" /> 
      <UsbC name="usbc" /> 
    <pushbutton
      name="SW1"
      footprint="pushbutton"
    />
    <led name="LED1" footprint="0603" color="red" /> 
    <resistor name="R1" footprint="0603" resistance="4.7kΩ" /> 
    <resistor name="R2" footprint="0603" resistance="220Ω" /> 
    <resistor name="R3" footprint="0603" resistance="10kΩ" />
    <resistor name="R4" footprint="0603" resistance="10kΩ" />
    <capacitor name="C1" footprint="0603" capacitance="0.1µF" />
    <capacitor name="C2" footprint="0805" capacitance="10µF" />
  <pinheader
    name="J1"
    pinCount={8}
    gender="female"
    footprint="pinrow6_rows2_female"
    doubleRow={true}
    showSilkscreenPinLabels={true}
    pinLabels={["VCC", "GND", "SDA", "SCL", "MISO", "MOSI", "SCK", "CS"]}
  />
    <pinheader
    name="J2"
    pinCount={5}
    gender="female"
    footprint="pinrow4_female"
    doubleRow={true}
    showSilkscreenPinLabels={true}
    pinLabels={["VCC", "GND", "SDA", "SCL", "MISO", "MOSI", "SCK", "CS"]}
  />
  </board>
)