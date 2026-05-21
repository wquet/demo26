import re
from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from .models import UserProfile


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password2 = serializers.CharField(write_only=True, required=True)
    email = serializers.EmailField(required=True)
    full_name = serializers.CharField(max_length=150, required=True)
    phone = serializers.CharField(max_length=20, required=True)

    class Meta:
        model = User
        fields = ('username', 'password', 'password2', 'email', 'full_name', 'phone')

    def validate_username(self, value):
        if not re.fullmatch(r'^[a-zA-Z0-9]+$', value):
            raise serializers.ValidationError('Логин должен содержать только латиницу и цифры')
        if len(value) < 6:
            raise serializers.ValidationError('Логин должен быть не менее 6 символов')
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError('Пользователь с таким логином уже существует')
        return value

    def validate_full_name(self, value):
        if not re.fullmatch(r'^[а-яёА-ЯЁ\s]+$', value):
            raise serializers.ValidationError('ФИО должно содержать только кириллицу и пробелы')
        return value

    def validate_phone(self, value):
        pattern = r'^8\(\d{3}\)\d{3}-\d{2}-\d{2}$'
        if not re.fullmatch(pattern, value):
            raise serializers.ValidationError('Телефон должен быть в формате 8(XXX)XXX-XX-XX')
        return value

    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({'password2': 'Пароли не совпадают'})
        return attrs

    def create(self, validated_data):
        full_name = validated_data.pop('full_name')
        phone = validated_data.pop('phone')
        validated_data.pop('password2')
        user = User.objects.create_user(**validated_data)
        UserProfile.objects.create(user=user, full_name=full_name, phone=phone)
        return user