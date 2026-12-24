'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { RadioCard } from '@/components/ui/choice-card';
import { Field, Label } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { NumberInput } from '@/components/ui/number-input';
import { RadioGroup } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Heading } from '@/components/ui/typography';

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

const delivery = [
  { value: 'pickup', title: 'Retirar na loja', description: 'Pronto hoje, depois das 16h.', price: 0 },
  { value: 'standard', title: 'Correios', description: 'Chega entre 4 e 6 de janeiro.', price: 18.4 },
  { value: 'express', title: 'Motoboy', description: 'Chega hoje, em até 3 horas.', price: 32 },
];

const UNIT_PRICE = 38.9;

/** Fechar um pedido: quantidade, entrega e total sempre à vista. */
export function Checkout() {
  const [quantity, setQuantity] = React.useState<number | null>(2);
  const [method, setMethod] = React.useState('standard');
  const [loading, setLoading] = React.useState(false);
  const shipping = delivery.find((option) => option.value === method)?.price ?? 0;
  const subtotal = (quantity ?? 0) * UNIT_PRICE;

  return (
    <main className="min-h-dvh bg-background px-4 py-8 text-foreground sm:px-8">
      <form
        className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[minmax(0,1fr)_20rem]"
        onSubmit={async (event) => {
          event.preventDefault();
          setLoading(true);
          await new Promise((resolve) => setTimeout(resolve, 900));
          setLoading(false);
        }}
      >
        <div className="flex flex-col gap-8">
          <Heading level={1} size="h2">
            Fechar pedido
          </Heading>

          <fieldset className="flex flex-col gap-4">
            <legend className="mb-3 text-base font-semibold">Entrega</legend>
            <RadioGroup
              value={method}
              onValueChange={(value) => setMethod(value as string)}
              aria-label="Forma de entrega"
              className="gap-2"
            >
              {delivery.map((option) => (
                <RadioCard
                  key={option.value}
                  value={option.value}
                  title={option.title}
                  description={option.description}
                  aside={
                    <span>
                      {option.price === 0 ? 'Grátis' : money.format(option.price)}
                    </span>
                  }
                />
              ))}
            </RadioGroup>
          </fieldset>

          {method !== 'pickup' && (
            <fieldset className="grid gap-4 sm:grid-cols-6">
              <legend className="mb-3 text-base font-semibold">Endereço</legend>
              <Field label="CEP" className="sm:col-span-2">
                <Input name="zip" inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" required />
              </Field>
              <Field label="Rua" className="sm:col-span-4">
                <Input name="street" autoComplete="address-line1" required />
              </Field>
              <Field label="Número" className="sm:col-span-2">
                <Input name="number" required />
              </Field>
              <Field label="Complemento" optional className="sm:col-span-4">
                <Input name="extra" autoComplete="address-line2" />
              </Field>
            </fieldset>
          )}
        </div>

        <aside className="flex h-fit flex-col gap-4 rounded-xl bg-surface p-5 text-sm md:sticky md:top-8">
          <Heading size="h4">Resumo</Heading>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-medium">Caderno pautado A5</p>
              <p className="text-muted-foreground">Capa dura, 160 páginas</p>
            </div>
            <p>{money.format(UNIT_PRICE)}</p>
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="quantidade" className="font-normal">
              Quantidade
            </Label>
            <NumberInput
              id="quantidade"
              size="sm"
              min={1}
              max={20}
              value={quantity}
              onValueChange={setQuantity}
              className="w-32"
            />
          </div>
          <Separator />
          <dl className="grid grid-cols-[1fr_auto] gap-y-1.5">
            <dt className="text-muted-foreground">Produtos</dt>
            <dd className="text-right">{money.format(subtotal)}</dd>
            <dt className="text-muted-foreground">Entrega</dt>
            <dd className="text-right">{money.format(shipping)}</dd>
            <dt className="pt-2 text-base font-semibold">Total</dt>
            <dd className="pt-2 text-right text-base font-semibold">{money.format(subtotal + shipping)}</dd>
          </dl>
          <Button type="submit" size="lg" loading={loading}>
            Pagar {money.format(subtotal + shipping)}
          </Button>
        </aside>
      </form>
    </main>
  );
}
