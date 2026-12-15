
# Jest – Setup y conceptos básicos

## 1. Setup de Jest

### Instalar Jest

```bash
npm init -y
npm install --save-dev jest
```

### Configurar package.json

Añadir el siguiente script:

```json
"scripts": {
    "test": "jest"
}
```

### Estructura del proyecto

```text
project/
├── script.js
├── index.html
├── styles.css
├── tests/
│   └── script.test.js
└── package.json
```

### Exportar funciones

En `script.js`:

```javascript
module.exports = {
    playButton,
    stopButton,
    resetButton
};
```

En `script.test.js`:

```javascript
const {
    playButton,
    stopButton,
    resetButton
} = require("../script");
```

### Ejecutar los tests

```bash
npm test
```

---

## 2. Conceptos fundamentales

### describe()

Agrupa varios tests relacionados.

```javascript
describe("Audio button functions", () => {
    // Tests aquí
});
```

**Objetivo:** organizar las pruebas por funcionalidades.

### test()

Define una prueba individual que comprueba un comportamiento concreto.

```javascript
test("playButton should call audio.play()", () => {
    playButton(audio);

    expect(audio.play).toHaveBeenCalled();
});
```

**Objetivo:** comprobar que una funcionalidad funciona como esperamos.

### jest.fn()

Crea una función simulada (*mock function*).

```javascript
const audio = {
    play: jest.fn(),
    pause: jest.fn()
};
```

**Objetivo:** simular funciones sin ejecutar su comportamiento real. Permite comprobar si han sido llamadas y cuántas veces.

### beforeEach()

Ejecuta un bloque de código antes de cada test.

```javascript
beforeEach(() => {
    audio = {
        play: jest.fn(),
        pause: jest.fn(),
        currentTime: 15
    };
});
```

**Objetivo:** preparar el entorno de pruebas y garantizar que cada test comienza con datos independientes.

### expect()

Permite establecer una expectativa sobre el resultado de una prueba.

```javascript
expect(audio.play).toHaveBeenCalled();

expect(audio.play).toHaveBeenCalledTimes(1);

expect(audio.currentTime).toBe(0);
```

**Objetivo:** verificar que el resultado obtenido coincide con el esperado.

---

## 3. Matchers más utilizados

| Matcher | Qué comprueba |
|---|---|
| `toBe(value)` | Igualdad estricta |
| `toEqual(value)` | Igualdad de valores/estructuras |
| `toBeTruthy()` | Que el valor sea verdadero |
| `toBeFalsy()` | Que el valor sea falso |
| `toHaveBeenCalled()` | Que una función haya sido llamada |
| `toHaveBeenCalledTimes(n)` | Número de llamadas |
| `toHaveBeenCalledWith(args)` | Argumentos utilizados en la llamada |

---

## 4. Ejemplo completo

```javascript
describe("Audio button functions", () => {

    let audio;

    beforeEach(() => {
        audio = {
            play: jest.fn(),
            pause: jest.fn(),
            currentTime: 15
        };
    });

    test("playButton should call audio.play()", () => {
        playButton(audio);

        expect(audio.play).toHaveBeenCalled();
    });

    test("stopButton should call audio.pause()", () => {
        stopButton(audio);

        expect(audio.pause).toHaveBeenCalled();
    });

    test("resetButton should set currentTime to 0", () => {
        resetButton(audio);

        expect(audio.currentTime).toBe(0);
    });

});
```

---

## 5. Resumen conceptual

- **describe:** agrupa tests relacionados.
- **test:** define una prueba individual.
- **jest.fn():** crea funciones simuladas (mocks).
- **beforeEach:** ejecuta una preparación antes de cada test.
- **expect:** comprueba que el resultado es el esperado.
- **matcher:** define qué condición queremos verificar.

**Idea clave:** Jest permite comprobar que nuestro código se comporta como esperamos sin tener que ejecutar necesariamente todas las funcionalidades reales (como reproducir un archivo de audio).
