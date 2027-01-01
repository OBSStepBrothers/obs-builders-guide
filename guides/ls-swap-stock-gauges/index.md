Source: https://app.obsstepbrothers.com/guides/ls-swap-stock-gauges/
Publisher: OBS Step Brothers
Updated: 2027-01-01

# Stock gauges on an LS swap

Covers: 88 to 94 clusters, Gen 3 LS 

Keep your factory gauges and wire them straight in. No OBD2 reader, no screen. Every gauge gets its own sender or its own signal.

[Build](https://app.obsstepbrothers.com/#build)

## How it works

Your old gauges read one of three things: a sender that changes resistance (temp, oil, fuel), a signal (tach, speedometer, check engine light) or key power (volts). The LS mostly talks to its own computer. So the gauges get their own senders, and the computer is set up to send the tach and speed signals your cluster understands.

Be careful at the computer plugs. A wrong pin can damage the computer or make the truck run bad. Unhook the battery before you add or move a wire. Check every pin against the pinout for your exact computer, because they aren't all the same. Test with a meter, never a test light, since a test light can pull too much current through the computer. Never put 12 volts straight on a computer wire. The tach resistor is the only thing that goes to key power, and it goes through the resistor and a fuse. Use a proper terminal tool, not a pick, and don't pierce wires.

## The wiring at a glance

What feeds each factory gauge on an 88 to 94 truck after an LS swap.

## Temperature

- Leave the LS computer's own temp sensor alone. 99 and newer ones are two wire and only talk to the computer.
- Put a gauge sender for your truck in the port the computer isn't using. On most Gen 3 engines that's a plug in the passenger head. The port is M12 x 1.5, so you need an adapter. One that's sold: ICT Billet 551179, M12 male to 3/8 NPT female, made for small block temp senders.
- Run the truck's dark green wire to it. The sender grounds through its threads, so go light on thread sealant or it may not ground.
- The other way: a 1998 F-body three wire sensor, GM 12551708, in place of the computer's sensor. Pin A is the computer's sensor ground, pin B is the computer's temp signal, and pin C is the gauge. Only the 98 has pin C. It can read a little off on these gauges, and some owners add a resistor to fix it.

If the temp gauge pins hot the second the key comes on, the gauge wire is touching ground. Usually it's on the wrong pin, or rubbed through on the block or headers. With the key on, unplug the sender. If the needle drops, fix the pin or the sender. If it stays pinned, the wire is shorted.

## Oil pressure

- The factory oil port is at the back of the engine, behind the intake. It's M16 x 1.5.
- Use an M16 to 1/8 NPT adapter, like AutoMeter 2268, and thread in a gauge sender that matches your truck's gauge. Leave the truck's tan wire on it.
- The computer doesn't need the LS oil sensor to run. If you want to keep both, a relocation plate with two 1/8 NPT ports does that.
- Check your sender's thread before you buy the adapter. Most gauge senders are 1/8 NPT.

## Tach

- The truck's white wire goes to the LS computer's tach output, called Engine Speed Signal on the pinout. On Gen 3 truck computers it's the white wire at pin 10: in the red plug on 99 to 02 computers (blue and red plugs), and in the green plug on 03 to 07 (blue and green plugs). Check it against your computer's pinout before you touch it.
- An LS computer sends a 4 cylinder tach signal from the factory. Your tach expects a V8, so it reads half until a tuner sets the output to 8 cylinders.
- Some computers send a weak tach signal, so the needle won't move. The 0411 and the 03 and newer computers are the usual ones. The fix is a pull-up resistor: one leg on the tach wire, the other on a fused key power wire. Owners use 1,000 to 5,000 ohms. Some tuning software can turn on a pull-up in the tune instead, so ask your tuner first.

## Speedometer

- The LS computer sends out a 4,000 pulse per mile speed signal. On Gen 3 truck computers it's pin 50, dark green with white, in the red plug on 99 to 02 and the green plug on 03 to 07. It only reads right after the tune has your tire size and gears.
- Late 91 to 94 clusters use a separate DRAC box. Owners run the computer's 4,000 signal to the light blue with black wire that goes from the DRAC to the speedometer, and leave the old DRAC out of it.
- 88 to early 91 half-moon clusters have the DRAC inside. They want the two wires straight from a speed sensor, and the computer's signal isn't the kind they read. Use a speed signal converter box, or swap to a late 91 to 94 cluster.

## Check engine light

The truck's brown with white wire goes to the LS computer's check engine output. The computer turns the bulb on by grounding it. It should light with the key on and go out once it starts.

## Fuel and volts

Leave them alone. The fuel gauge reads the tank, not the engine, and the voltmeter reads key power.

## Test it before you put the dash back

- Key on, engine off: check engine light on. Temp and oil sit low.
- Temp and oil: with the key on, touch the sender wire to ground for one second. The needle should swing all the way. That proves the gauge and wire are good, so any problem is the sender. Don't hold it there.
- Start it: oil comes up right away, temp climbs as it warms, the tach reads idle where your scanner says it is.
- Drive it with a phone GPS app to check the speedometer.

Don't split the transmission's speed sensor between the LS computer and your cluster. The computer shifts the transmission off that signal, and sharing it can cause problems. Give the cluster the computer's speed output or a converter box instead.

The tach and speedometer need the LS computer set up for them in the tune. Wiring alone won't fix them. Tell your tuner it's going into a truck with the factory cluster.

These steps are for 88 to 94 clusters. 95 to 98 clusters are on their way. Every engine harness has its own colors, so go by its diagram on the engine side.

[Next 1991 to 93 4L80E behind an LS](https://app.obsstepbrothers.com/guides/early-4l80e-ls-swap/)[Know a better way? Send it in ›](https://app.obsstepbrothers.com/#wiring-tip)
