# @mapconductor/js-for-here

The framework-independent half of the MapConductor HERE provider (HERE Maps API
for JavaScript): controller, overlay renderers, designs, view state, camera and
zoom/altitude conversion, and the platform store. UI bindings add only a map
view on top: `@mapconductor/vue-for-here` today, `react-for-here` later
(see `../VUE_PORT.md`).

Moved out of react-for-here without behaviour changes. Until react-for-here is
switched over, the same code exists in both places: fix bugs in both.

Apps do not install this directly; it comes with the binding package. The HERE
Maps API for JavaScript itself is not bundled: the host page loads it (the `H`
global), as HERE's quick-start guide does. `./state` is a native-safe entry
(designs and view state only).

```shell
npm run build   # tsup (index + state), then dist/here.d.ts for the `H` types
npm test        # node:test cases against a fake `H`, no DOM needed
```
