from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()


class RegistrationSerializer(serializers.ModelSerializer):
	password = serializers.CharField(write_only=True, min_length=6)
	role = serializers.ChoiceField(
		choices=("admin", "user"),
		write_only=True,
		default="user",
	)

	class Meta:
		model = User
		fields = (
			"id",
			"username",
			"email",
			"password",
			"role",
			"is_staff",
			"is_superuser",
		)

		read_only_fields = (
			"id",
			"is_staff",
			"is_superuser",
		)

	def create(self, validated_data):
		role = validated_data.pop("role", "user")
		password = validated_data.pop("password")

		user = User(**validated_data)
		user.set_password(password)

		if role == "admin":
			user.is_staff = True
			user.is_superuser = True
		else:
			user.is_staff = False
			user.is_superuser = False

		user.save()

		return user
