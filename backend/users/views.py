from django.contrib import messages
from django.contrib.auth import login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.views import LoginView
from django.shortcuts import get_object_or_404, redirect, render

from orders.models import Order

from .forms import AddressForm, LoginForm, ProfileForm, RegisterForm, UserUpdateForm
from .models import Address, UserProfile


class UserLoginView(LoginView):
    template_name = 'users/login.html'
    authentication_form = LoginForm
    redirect_authenticated_user = True


def register(request):
    if request.method == 'POST':
        form = RegisterForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            messages.success(request, 'Account created successfully.')
            return redirect('core:home')
    else:
        form = RegisterForm()

    return render(request, 'users/register.html', {'form': form})


def logout_view(request):
    logout(request)
    return redirect('core:home')


@login_required
def dashboard(request):
    orders = Order.objects.filter(user=request.user).order_by('-created')[:5]
    wishlist_count = request.user.wishlist_items.count()

    return render(
        request,
        'users/dashboard.html',
        {
            'orders': orders,
            'wishlist_count': wishlist_count,
            'address_count': request.user.addresses.count(),
        },
    )


@login_required
def profile(request):
    profile_obj, _ = UserProfile.objects.get_or_create(user=request.user)
    user_form = UserUpdateForm(request.POST or None, instance=request.user)
    profile_form = ProfileForm(request.POST or None, request.FILES or None, instance=profile_obj)

    if request.method == 'POST' and user_form.is_valid() and profile_form.is_valid():
        user_form.save()
        profile_form.save()
        messages.success(request, 'Profile updated successfully.')
        return redirect('users:profile')

    return render(
        request,
        'users/profile.html',
        {
            'user_form': user_form,
            'profile_form': profile_form,
        },
    )


@login_required
def address_list(request):
    addresses = request.user.addresses.all()
    return render(request, 'users/address_list.html', {'addresses': addresses})


@login_required
def address_create(request):
    form = AddressForm(request.POST or None)
    if request.method == 'POST' and form.is_valid():
        address = form.save(commit=False)
        address.user = request.user
        address.save()
        messages.success(request, 'Address added successfully.')
        return redirect('users:address_list')

    return render(request, 'users/address_form.html', {'form': form, 'title': 'Add Address'})


@login_required
def address_edit(request, pk):
    address = get_object_or_404(Address, pk=pk, user=request.user)
    form = AddressForm(request.POST or None, instance=address)

    if request.method == 'POST' and form.is_valid():
        form.save()
        messages.success(request, 'Address updated successfully.')
        return redirect('users:address_list')

    return render(request, 'users/address_form.html', {'form': form, 'title': 'Edit Address'})


@login_required
def address_delete(request, pk):
    address = get_object_or_404(Address, pk=pk, user=request.user)
    if request.method == 'POST':
        address.delete()
        messages.info(request, 'Address deleted.')
        return redirect('users:address_list')
    return render(request, 'users/address_delete_confirm.html', {'address': address})


@login_required
def address_set_default(request, pk):
    address = get_object_or_404(Address, pk=pk, user=request.user)
    address.is_default = True
    address.save(update_fields=['is_default', 'modified'])
    messages.success(request, 'Default address updated.')
    return redirect('users:address_list')
