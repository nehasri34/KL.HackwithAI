from __future__ import annotations

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.place import Place
from app.models.provider import Provider
from app.models.restaurant import Restaurant


async def seed_if_empty(db: AsyncSession) -> None:
    places_count = (await db.execute(select(func.count()).select_from(Place))).scalar_one()
    if places_count == 0:
        db.add_all(
            [
                Place(
                    id="seed_place_old_city_walk",
                    name="Old City Heritage Walk",
                    category="culture",
                    address="Old City",
                    lat=17.3606,
                    lng=78.4747,
                    rating=4.6,
                    source="seed",
                    raw={"nearbyAttractions": ["Local bazaar", "Street food lane"]},
                ),
                Place(
                    id="seed_place_lakefront_sunset",
                    name="Lakefront Sunset Point",
                    category="nature",
                    address="Lakefront",
                    lat=17.4239,
                    lng=78.4738,
                    rating=4.4,
                    source="seed",
                    raw={"nearbyAttractions": ["Boat ride", "Coffee roasters"]},
                ),
                Place(
                    id="seed_place_art_district",
                    name="City Art District",
                    category="shopping",
                    address="Art District",
                    lat=17.4375,
                    lng=78.4483,
                    rating=4.2,
                    source="seed",
                    raw={"nearbyAttractions": ["Galleries", "Handmade crafts"]},
                ),
            ]
        )

    restaurants_count = (await db.execute(select(func.count()).select_from(Restaurant))).scalar_one()
    if restaurants_count == 0:
        db.add_all(
            [
                Restaurant(
                    id="seed_rest_veg_bistro",
                    name="Vegetarian Bistro",
                    cuisine="Indian",
                    vegetarian_friendly=True,
                    price_level=2,
                    address="Central",
                    lat=17.3850,
                    lng=78.4867,
                    rating=4.5,
                    source="seed",
                    raw={},
                ),
                Restaurant(
                    id="seed_rest_street_food",
                    name="Street Food Lane",
                    cuisine="Local Street Food",
                    vegetarian_friendly=True,
                    price_level=1,
                    address="Old City",
                    lat=17.3610,
                    lng=78.4740,
                    rating=4.3,
                    source="seed",
                    raw={},
                ),
            ]
        )

    providers_count = (await db.execute(select(func.count()).select_from(Provider))).scalar_one()
    if providers_count == 0:
        db.add_all(
            [
                Provider(
                    id="seed_provider_taxi_1",
                    name="City Taxi Co.",
                    kind="taxi",
                    phone="+91-00000-00000",
                    address="Hyderabad",
                    meta={
                        "services": [
                            {"id": "svc_taxi_airport", "name": "Airport pickup", "type": "taxi"},
                            {"id": "svc_taxi_city", "name": "City ride", "type": "taxi"},
                        ]
                    },
                ),
                Provider(
                    id="seed_provider_rest_1",
                    name="Vegetarian Bistro",
                    kind="restaurant",
                    phone="+91-11111-11111",
                    address="Central",
                    meta={"services": [{"id": "svc_table", "name": "Table reservation", "type": "restaurant"}]},
                ),
                Provider(
                    id="seed_provider_guide_1",
                    name="Heritage Walk Guides",
                    kind="tour_guide",
                    phone="+91-22222-22222",
                    address="Old City",
                    meta={"services": [{"id": "svc_walk", "name": "Heritage walk", "type": "tour_guide"}]},
                ),
            ]
        )

    await db.commit()

