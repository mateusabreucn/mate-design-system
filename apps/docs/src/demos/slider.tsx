import { Slider, SliderLabel, SliderValue } from '@mate-ui/react';

export default function SliderDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <Slider defaultValue={20} min={8} max={64}>
        <SliderLabel>Password length</SliderLabel>
        <SliderValue />
      </Slider>
      {/* An array gives a range with two thumbs. */}
      <Slider defaultValue={[20, 60]} step={5} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}>
        <SliderLabel>Price range</SliderLabel>
        <SliderValue />
      </Slider>
    </div>
  );
}
