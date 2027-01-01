Source: https://app.obsstepbrothers.com/guides/dakota-digital-wiring/
Publisher: OBS Step Brothers
Updated: 2027-01-01

# Wiring Dakota Digital gauges in an 88 to 94

Covers 88 to 94 trucks, HDX and VHX kits

[Build](https://app.obsstepbrothers.com/#build)

88 to 91 trucks: your speed sensor box is inside the factory cluster. Take the cluster out and the engine computer, cruise and rear ABS lose their speed signal, and you can get code 24. Plan for that before you cut. Some guys add the separate box from a 92 to 94. On 92 to 94 trucks that box is behind the glove box, so it keeps working.

## How it works

The new gauges get wired to a control box, and the box needs a few of the wires that used to go to your factory gauges. You cut the plug off, or pull the wires out of it, and run each one to the box. The new oil and temperature gauges use Dakota's own sensors, so those two factory wires don't get used.

## Before you start

1. Take pictures of the plug from both sides.
2. Put a piece of tape on every wire and write what it does.
3. Cut a few inches back from the plug so you can splice it later, and keep the plug.
4. Unhook the battery first.

## Wire by wire

- Your truck | What it was | Where it goes on the box
- Pink with black | Gauge power, key on | IGNITION PWR. Keep it fused
- Orange, from the CTSY fuse | Not in the gauge plug. Get it at the fuse block | 12 VDC CONSTANT. Keep it fused
- Black | Gauge ground | GROUND. A clean bolt on bare metal is better
- Light blue | Left blinker | LEFT
- Dark blue | Right blinker | RIGHT
- Light green | High beams | HIGH
- Tan with white | Brake warning light | BRAKE
- Brown with white | Check engine light | ENGINE
- Gray, or brown from the park lights | Dash lights | DIM. Brown gives it full power, so your dimmer wheel won't affect it
- Purple | Gas gauge | FUEL SIG. Run FUEL GND back to the sender's ground, and pick the GM sender in setup. Check for voltage on purple first. One owner found 12 volts on his
- Light blue with black | Speedometer, 92 to 94 | SPEED SIG. With one wire, leave the speed power and ground open
- White | Tach | TACH. With an LS, use the engine computer's tach wire and try the 4 cylinder setting
- Purple, 4WD trucks | 4WD light | The box wants a ground here and this wire has 12 volts. Use EX+ and name it 4x4
- Tan | Factory oil pressure | Not used. Cap it. Dakota's sensor plugs into the box
- Dark green | Factory temperature | Not used. Cap it. Dakota's sensor plugs into the box
- Brown | Battery light. It wakes up the alternator | Don't just cap it. Run it to key power through a small bulb or resistor, or the alternator may not charge

You're done whenEvery gauge reads, the blinkers and high beam light up, and the battery charges at 13.5 volts or more.

Still stuck?Leave the factory oil pressure switch on the engine. It's also the fuel pump's backup. One owner put the new sensor in its place and the truck wouldn't start.

Look up the plugs[Gauge cluster, 92 to 94](https://app.obsstepbrothers.com/guides/gauge-cluster-wiring-92-94/)[Gauge cluster, 88 to 91](https://app.obsstepbrothers.com/guides/gauge-cluster-wiring-88-91/)[Speed sensor box](https://app.obsstepbrothers.com/guides/drac-vssb-wiring/)

[Back to Build](https://app.obsstepbrothers.com/#build)[Know a better way? Send it in ›](https://app.obsstepbrothers.com/#wiring-tip)
