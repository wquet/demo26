from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth.models import User
from .serializers import RegisterSerializer
from .models import UserProfile
from .mongo import MongoDB
from datetime import datetime


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = RegisterSerializer

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({'detail': 'Пользователь успешно создан'}, status=status.HTTP_201_CREATED)


class UserBookingsView(APIView):
    permission_classes = (permissions.IsAuthenticated,)

    ROOM_TYPES = {'AUD': 'Аудитория', 'COW': 'Коворкинг', 'CIN': 'Кинозал'}
    STATUS_CHOICES = {'PENDING': 'Новая', 'APPROVED': 'Мероприятие назначено', 'COMPLETED': 'Мероприятие завершено'}
    PAYMENT_METHODS = {'CASH': 'Наличные', 'ONLINE': 'Онлайн', 'INVOICE': 'Счёт'}

    def get(self, request):
        mongo = MongoDB()
        bookings = mongo.get_user_bookings(request.user.id)
        for b in bookings:
            b['_id'] = str(b['_id'])
            b['id'] = b['_id']
            b['room_type_display'] = self.ROOM_TYPES.get(b.get('room_type', ''), '')
            b['status_display'] = self.STATUS_CHOICES.get(b.get('status', ''), '')
            b['payment_method_display'] = self.PAYMENT_METHODS.get(b.get('payment_method', ''), '')
        return Response(bookings)

    def post(self, request):
        room_type = request.data.get('room_type')
        start_time = request.data.get('start_time')
        payment_method = request.data.get('payment_method')

        if not room_type or not start_time or not payment_method:
            return Response({'error': 'Все поля обязательны'}, status=400)

        try:
            start_dt = datetime.fromisoformat(start_time.replace('Z', '+00:00'))
        except:
            return Response({'start_time': 'Неверный формат даты'}, status=400)

        if start_dt.replace(tzinfo=None) < datetime.utcnow():
            return Response({'start_time': 'Нельзя выбрать прошедшую дату'}, status=400)

        mongo = MongoDB()
        booking = mongo.create_booking(request.user.id, room_type, start_dt, payment_method)
        booking['_id'] = str(booking['_id'])
        booking['id'] = booking['_id']
        booking['room_type_display'] = self.ROOM_TYPES.get(room_type, '')
        booking['status_display'] = 'Ожидание'
        booking['payment_method_display'] = self.PAYMENT_METHODS.get(payment_method, '')
        return Response(booking, status=201)


class BookingUpdateView(APIView):
    permission_classes = (permissions.IsAdminUser,)

    def patch(self, request, pk):
        new_status = request.data.get('status')
        if new_status not in ('PENDING', 'APPROVED', 'COMPLETED'):
            return Response({'status': 'Неверный статус'}, status=400)
        mongo = MongoDB()
        mongo.update_booking_status(pk, new_status)
        return Response({'status': 'updated'})


class ProfileView(APIView):
    permission_classes = (permissions.IsAuthenticated,)

    def get(self, request, user_id=None):
        user = request.user
        profile, created = UserProfile.objects.get_or_create(
            user=user,
            defaults={'full_name': 'Не указано', 'phone': '8(000)000-00-00'}
        )
        mongo = MongoDB()
        return Response({
            'user_id': user.id,
            'username': user.username,
            'email': user.email or '',
            'full_name': profile.full_name,
            'phone': profile.phone,
            'date_joined': user.date_joined,
            'bookings_count': len(mongo.get_user_bookings(user.id)),
        })

    def patch(self, request, user_id=None):
        user = request.user
        profile, created = UserProfile.objects.get_or_create(
            user=user,
            defaults={'full_name': 'Не указано', 'phone': '8(000)000-00-00'}
        )
        data = request.data
        if 'email' in data:
            user.email = data['email']
            user.save()
        if 'full_name' in data:
            profile.full_name = data['full_name']
        if 'phone' in data:
            profile.phone = data['phone']
        profile.save()
        return Response({
            'message': 'Профиль обновлён',
            'full_name': profile.full_name,
            'phone': profile.phone,
            'email': user.email,
        })