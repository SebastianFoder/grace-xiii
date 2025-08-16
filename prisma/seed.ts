import {
  PrismaClient,
  OWRole,
  MapMode,
  PushPointType,
  Side,
} from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding heroes...");

  const data = await fetch(
    "https://overfast-api.tekrop.fr/heroes?locale=en-us"
  );

  const heroData: {
    key: string;
    name: string;
    role: "support" | "tank" | "damage";
    portrait: string;
  }[] = await data.json();

  function heroRoleToOWRole(role: string): OWRole {
    switch (role) {
      case "support":
        return OWRole.SUPPORT;
      case "tank":
        return OWRole.TANK;
      case "damage":
        return OWRole.DPS;
      default:
        throw new Error(`Unknown role: ${role}`);
    }
  }

  for (const hero of heroData) {
    await prisma.hero.upsert({
      where: { name: hero.name },
      update: {},
      create: {
        key: hero.key,
        name: hero.name,
        role: heroRoleToOWRole(hero.role),
        imageUrl: hero.portrait,
      },
    });
  }

  console.log("Seeding maps...");

  const mapFetch = await fetch(
    "https://overfast-api.tekrop.fr/maps?locale=en-us"
  );

  const mapData: {
    name: string;
    gamemodes: [
      | "assault"
      | "capture-the-flag"
      | "clash"
      | "control"
      | "deathmatch"
      | "elimination"
      | "escort"
      | "flashpoint"
      | "hybrid"
      | "push"
      | "team-deathmatch"
      | "practice-range"
      | "workshop"
    ];
    screenshot: string;
  }[] = await mapFetch.json();

  function gamemodeToMapMode(gamemode: string): MapMode {
    switch (gamemode) {
      case "control":
        return MapMode.CONTROL;
      case "escort":
        return MapMode.ESCORT;
      case "flashpoint":
        return MapMode.FLASHPOINT;
      case "hybrid":
        return MapMode.HYBRID;
      case "push":
        return MapMode.PUSH;
      default:
        return MapMode.OTHER; // Default case for any unknown gamemodes
    }
  }

  for (const map of mapData) {
    const createdMap = await prisma.map.upsert({
      where: { name: map.name },
      update: {},
      create: {
        name: map.name,
        mode: gamemodeToMapMode(
          map.gamemodes.length > 0 ? map.gamemodes[0] : "other"
        ),
        imageUrl: map.screenshot,
      },
    });

    switch (createdMap.mode) {
      case MapMode.HYBRID:
      case MapMode.ESCORT:
      case MapMode.CONTROL:
        await prisma.mapPoint.create({
          data: {
            mapId: createdMap.id,
            name: "A",
          },
        });
        await prisma.mapPoint.create({
          data: {
            mapId: createdMap.id,
            name: "B",
          },
        });
        await prisma.mapPoint.create({
          data: {
            mapId: createdMap.id,
            name: "C",
          },
        });
        break;
      case MapMode.PUSH:
        await prisma.mapPoint.create({
          data: {
            mapId: createdMap.id,
            name: "Start",
            pushType: PushPointType.BEFORE_CHECKPOINT,
          },
        });
        await prisma.mapPoint.create({
          data: {
            mapId: createdMap.id,
            name: "Checkpoint 1",
            pushType: PushPointType.AFTER_CHECKPOINT,
          },
        });
        break;
      case MapMode.FLASHPOINT:
        await prisma.mapPoint.create({
          data: {
            mapId: createdMap.id,
            name: "Flashpoint Point 1",
            pointNum: 1,
          },
        });
        await prisma.mapPoint.create({
          data: {
            mapId: createdMap.id,
            name: "Flashpoint Point 2",
            pointNum: 2,
          },
        });
        await prisma.mapPoint.create({
          data: {
            mapId: createdMap.id,
            name: "Flashpoint Point 3",
            pointNum: 3,
          },
        });
        await prisma.mapPoint.create({
          data: {
            mapId: createdMap.id,
            name: "Flashpoint Point 4",
            pointNum: 4,
          },
        });
        await prisma.mapPoint.create({
          data: {
            mapId: createdMap.id,
            name: "Flashpoint Point 5",
            pointNum: 5,
          },
        });
        break;

      default:
        console.warn(`Unknown map mode: ${createdMap.mode}`);
    }
  }

  console.log("✅ Seeding finished!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
