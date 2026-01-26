import asyncio
import sys
from pathlib import Path
sys.path.append(str(Path(__file__).parent))

from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from datetime import datetime, timezone
import uuid

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

async def seed_data():
    # Clear existing data
    await db.categories.delete_many({})
    await db.products.delete_many({})
    await db.admin_users.delete_many({})
    
    print("Creating categories...")
    categories = [
        {
            "id": str(uuid.uuid4()),
            "name": "Hair Care",
            "name_ar": "العناية بالشعر",
            "image": "https://images.unsplash.com/photo-1755034074327-9dcbdaf36981?crop=entropy&cs=srgb&fm=jpg&q=85",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Body Care",
            "name_ar": "العناية بالجسم",
            "image": "https://images.unsplash.com/photo-1749856727296-481414df24e5?crop=entropy&cs=srgb&fm=jpg&q=85",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Skin Care",
            "name_ar": "العناية بالبشرة",
            "image": "https://images.pexels.com/photos/13573919/pexels-photo-13573919.jpeg",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    await db.categories.insert_many(categories)
    print(f"Created {len(categories)} categories")
    
    print("Creating products...")
    products = [
        {
            "id": str(uuid.uuid4()),
            "name": "Nourishing Shampoo",
            "name_ar": "شامبو مغذي",
            "description": "Deep nourishing shampoo for healthy, shiny hair",
            "description_ar": "شامبو مغذي عميق للحصول على شعر صحي ولامع",
            "price": 89.99,
            "category_id": categories[0]["id"],
            "image": "https://images.unsplash.com/photo-1747858989102-cca0f4dc4a11?crop=entropy&cs=srgb&fm=jpg&q=85",
            "stock": 50,
            "rating": 4.8,
            "reviews_count": 124,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Repair Hair Mask",
            "name_ar": "ماسك إصلاح الشعر",
            "description": "Intensive repair treatment for damaged hair",
            "description_ar": "علاج مكثف لإصلاح الشعر التالف",
            "price": 129.99,
            "category_id": categories[0]["id"],
            "image": "https://images.unsplash.com/photo-1749856727296-481414df24e5?crop=entropy&cs=srgb&fm=jpg&q=85",
            "stock": 30,
            "rating": 4.9,
            "reviews_count": 89,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Body Lotion",
            "name_ar": "لوشن الجسم",
            "description": "Hydrating body lotion with natural ingredients",
            "description_ar": "لوشن مرطب للجسم بمكونات طبيعية",
            "price": 69.99,
            "category_id": categories[1]["id"],
            "image": "https://images.pexels.com/photos/13573919/pexels-photo-13573919.jpeg",
            "stock": 75,
            "rating": 4.7,
            "reviews_count": 156,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Body Scrub",
            "name_ar": "مقشر الجسم",
            "description": "Gentle exfoliating scrub for smooth skin",
            "description_ar": "مقشر لطيف للحصول على بشرة ناعمة",
            "price": 79.99,
            "category_id": categories[1]["id"],
            "image": "https://images.unsplash.com/photo-1747858989102-cca0f4dc4a11?crop=entropy&cs=srgb&fm=jpg&q=85",
            "stock": 40,
            "rating": 4.6,
            "reviews_count": 98,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Face Serum",
            "name_ar": "سيروم الوجه",
            "description": "Anti-aging serum with vitamin C",
            "description_ar": "سيروم مضاد للشيخوخة بفيتامين سي",
            "price": 199.99,
            "category_id": categories[2]["id"],
            "image": "https://images.unsplash.com/photo-1749856727296-481414df24e5?crop=entropy&cs=srgb&fm=jpg&q=85",
            "stock": 25,
            "rating": 4.9,
            "reviews_count": 203,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Moisturizing Cream",
            "name_ar": "كريم مرطب",
            "description": "24-hour hydration for all skin types",
            "description_ar": "ترطيب لمدة 24 ساعة لجميع أنواع البشرة",
            "price": 149.99,
            "category_id": categories[2]["id"],
            "image": "https://images.pexels.com/photos/13573919/pexels-photo-13573919.jpeg",
            "stock": 60,
            "rating": 4.8,
            "reviews_count": 178,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    await db.products.insert_many(products)
    print(f"Created {len(products)} products")
    
    print("Creating admin user...")
    import bcrypt
    password = "admin123"
    hashed = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    
    admin = {
        "id": str(uuid.uuid4()),
        "username": "admin",
        "email": "admin@feminaglow.com",
        "password": hashed,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    
    await db.admin_users.insert_one(admin)
    print(f"Created admin user: username=admin, password=admin123")
    
    print("\n✅ Seed data created successfully!")
    print("\nTo login as admin:")
    print("  Username: admin")
    print("  Password: admin123")

if __name__ == "__main__":
    asyncio.run(seed_data())
    print("\nDone!")
