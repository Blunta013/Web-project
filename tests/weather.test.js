/**
 * @jest-environment jsdom
 */

const getWeather = require('../weather');

describe('getWeather', () => {
  beforeEach(() => {
    // Minimal DOM expected by the function
    document.body.innerHTML = `
      <input id="city" />
      <div id="temp"></div>
      <img id="icon" style="display:none;" />
      <div id="desc"></div>
      <span id="humidity"></span>
      <span id="wind"></span>
    `;
  });

  afterEach(() => {
    jest.resetAllMocks();
    document.body.innerHTML = '';
  });

  it('updates DOM with fetched weather data', async () => {
    // Arrange
    document.getElementById('city').value = 'TestCity';

    const fakeResponse = {
      cod: 200,
      weather: [{ icon: '01d', description: 'clear sky' }],
      main: { temp: 25.4, humidity: 42 },
      wind: { speed: 3.5 }
    };

    global.fetch = jest.fn(() => Promise.resolve({ json: () => Promise.resolve(fakeResponse) }));

    // Act
    await getWeather();

    // Assert
    expect(document.getElementById('temp').textContent).toMatch(/25/);
    expect(document.getElementById('icon').src).toContain('01d');
    expect(document.getElementById('desc').textContent).toContain('CLEAR SKY');
    expect(document.getElementById('humidity').textContent).toBe('42%');
    expect(document.getElementById('wind').textContent).toBe('3.5 Km/h');
  });
});
