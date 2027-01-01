Source: https://app.obsstepbrothers.com/guides/relay-wiring/
Publisher: OBS Step Brothers
Updated: 2027-01-01

# How relays work, and how to wire in lights

Covers: Any 4 pin relay, any year You need: Test light or meter, two jumper wires, crimper

A relay lets a little switch run something big. It's how you add lights the right way, and a bad one can leave you stranded. Once you know what the four pins do, you can wire one or test one.

[Fuses, plugs, wire colors](https://app.obsstepbrothers.com/#wiring-s10)

## What a relay is

Your dash switch can't carry the power a set of lights pulls. So the switch only turns on a tiny magnet inside the relay. That magnet pulls a heavy switch closed, and the heavy switch sends power straight from the battery to the lights. The small side takes a fraction of an amp. The big side carries the load.

## Wiring in lights

## What each pin does

| Pin | What it does | Hook it to |
|---|---|---|
| 30 | Power in, big side | Battery positive, through a fuse close to the battery |
| 87 | Power out, big side | Your lights |
| 86 | Turns the magnet on | Your switch, which gets key-on power through a small fuse |
| 85 | The magnet's ground | Ground |
| 87a | Only on 5 pin relays. Has power when the relay is off | Leave it empty when you're adding lights |

Read the little drawing on the side of the relay before you wire it. Why: the numbers are standard, but the pins aren't always in the same spot, and some relays have a diode inside. A diode relay has to have power on 86 and ground on 85. Backward, it won't work and can be damaged.

## Step by step

- Mount the relay with the pins pointing down so water runs off it.
- Run a wire from battery positive to 30, with the fuse right by the battery. Size the fuse and the wire for what the lights pull. The box the lights came in tells you the amps.
- Run 87 to the lights. Ground the lights' black wire to clean, bare metal.
- Ground 85.
- For 86, get key-on power from the fuse box with an add-a-fuse (Go to [Fuse box and convenience center](https://app.obsstepbrothers.com/guides/fuse-box-diagram/) for which one). Run it to your switch, then from the switch to 86. Now the lights can't be left on with the key off.
- Switch has a light in it? It usually has its own ground wire. Ground it, or the switch won't light up.
- Turn it on. You should hear a click and the lights come on.

The fuse for 30 goes right at the battery, not back by the relay. Why: that wire is hot all the time. If it rubs through ahead of the fuse, nothing stops it, and it can start a fire.

## Test a relay on the bench

- Use a meter on 30 and 87 with nothing hooked up. It should show no connection. If it does, the relay is stuck on and it's bad.
- Run jumper wires from 86 to battery positive and 85 to negative. It should click.
- A click only proves the magnet works. Keep it clicked and check 30 to 87 again. Now it should show a connection.
- No click, or no connection while it's clicked, means a new relay.

## Test it in the truck

- Swap it with a relay you know works, as long as it's the exact same part number. If the problem moves with the relay, it's the relay.
- Or pull it and check the socket with a test light. The 30 hole should have power. With the key or switch on, one small-side hole should have power and the other should be ground.
- With that power there, jump the 30 hole to the 87 hole with a fused jumper wire. If the thing works now, the relay was bad. If it still doesn't, the problem is past the relay.

Use a fused jumper and only leave it in to test. Why: a jumped relay stays on no matter what. On the fuel pump relay, the pump can keep running even if the engine dies.

## On these trucks

- Some factory relays on these trucks are marked with letters instead of numbers. Go by the drawing on the relay and the page for that circuit in here, not these numbers.
- A bad fuel pump relay is a common reason these trucks crank but won't start. Go to [Cranks but gets no fuel](https://app.obsstepbrothers.com/guides/cranks-but-wont-start-no-fuel/).
- A dead horn is more often the parts inside the steering column than the relay. Click test the relay first, then go to [Horn doesn't work](https://app.obsstepbrothers.com/guides/horn-not-working/).

[Next Add lights the right way](https://app.obsstepbrothers.com/guides/add-lights-wiring/)[Know a better way? Send it in ›](https://app.obsstepbrothers.com/#wiring-tip)
