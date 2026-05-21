from pymongo import MongoClient
from django.conf import settings
from datetime import datetime
from bson import ObjectId

class MongoDB:
    _instance = None

    def __init__(self):
        if not MongoDB._instance:
            client = MongoClient(settings.MONGODB_HOST, settings.MONGODB_PORT)
            MongoDB._instance = client[settings.MONGODB_NAME]
        self.db = MongoDB._instance

    def get_bookings_collection(self):
        return self.db.bookings

    def create_booking(self, user_id, room_type, start_time, payment_method):
        booking = {
            'user_id': user_id,
            'room_type': room_type,
            'start_time': start_time,
            'payment_method': payment_method,
            'status': 'PENDING',
            'created_at': datetime.utcnow()
        }
        result = self.get_bookings_collection().insert_one(booking)
        booking['_id'] = result.inserted_id
        return booking

    def get_user_bookings(self, user_id):
        return list(self.get_bookings_collection().find(
            {'user_id': user_id}
        ).sort('created_at', -1))

    def update_booking_status(self, booking_id, status):
        self.get_bookings_collection().update_one(
            {'_id': ObjectId(booking_id)},
            {'$set': {'status': status}}
        )

    def get_all_bookings(self):
        return list(self.get_bookings_collection().find().sort('created_at', -1))