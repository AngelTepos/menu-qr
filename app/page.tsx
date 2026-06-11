export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <section className="mx-auto max-w-3xl px-6 py-10">
        <p className="text-sm uppercase tracking-[0.3em] text-amber-400">
          Menú digital
        </p>

        <h1 className="mt-4 text-4xl font-bold">
          Restaurante Demo
        </h1>

        <p className="mt-4 text-neutral-300">
          Escanea el QR, revisa nuestro menú y disfruta tu comida.
        </p>

        <div className="mt-10 space-y-8">
          <MenuSection
            title="Tacos"
            items={[
              {
                name: "Taco de pastor",
                description: "Tortilla de maíz, pastor, piña, cebolla y cilantro.",
                price: "$25",
              },
              {
                name: "Taco de arrachera",
                description: "Arrachera asada, guacamole y salsa de la casa.",
                price: "$38",
              },
            ]}
          />

          <MenuSection
            title="Bebidas"
            items={[
              {
                name: "Agua de horchata",
                description: "Agua fresca natural.",
                price: "$30",
              },
              {
                name: "Refresco",
                description: "355 ml.",
                price: "$25",
              },
            ]}
          />
        </div>
      </section>
    </main>
  );
}

function MenuSection({
  title,
  items,
}: {
  title: string;
  items: {
    name: string;
    description: string;
    price: string;
  }[];
}) {
  return (
    <section>
      <h2 className="border-b border-neutral-700 pb-2 text-2xl font-semibold">
        {title}
      </h2>

      <div className="mt-4 space-y-4">
        {items.map((item) => (
          <article
            key={item.name}
            className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="mt-1 text-sm text-neutral-400">
                  {item.description}
                </p>
              </div>

              <p className="font-bold text-amber-400">{item.price}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}