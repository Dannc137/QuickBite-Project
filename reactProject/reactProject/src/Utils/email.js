import emailjs from 'emailjs-com';

// Initialize EmailJS
emailjs.init('hFXStWc9it3HR5NXm');

export const sendReservationEmail = async (formData) => {
  // Validate required fields
  if (!formData.email?.trim()) {
    throw new Error('Customer email is required');
  }

  // Helper functions
  const formatDate = (dateStr) => {
    if (!dateStr) return 'Not specified';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return 'Not specified';
    try {
      const [hours, minutes] = timeStr.split(':');
      const hour = parseInt(hours);
      if (isNaN(hour)) return timeStr;
      
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const displayHour = hour % 12 || 12;
      return `${displayHour}:${minutes || '00'} ${ampm}`;
    } catch {
      return timeStr;
    }
  };

  // Prepare data for EmailJS template
  const templateParams = {
    to_name: formData.name || 'Customer',
    date: formatDate(formData.date),
    time: formatTime(formData.time),
    guests: formData.guests || 'Not specified',
    phone: formData.phone || 'Not provided',
    requests: formData.requests || 'None specified',
    reply_to: formData.email
  };

  try {
    const response = await emailjs.send(
      'service_g8re61s',
      'template_6849vcm',
      templateParams
    );
    
    return response;
  } catch (error) {
    console.error('Email sending failed:', error.message);
    throw error;
  }
};



export const sendOrderConfirmationEmail = async (orderData) => {
  if (!orderData.customer?.email?.trim()) {
    throw new Error('Customer email is required');
  }

  const formatNaira = (amount) => {
    return `₦${amount.toLocaleString('en-NG')}`;
  };

  // Create HTML for items with images
  const createItemsHTML = (items) => {
    return items.map(item => {
      const hasImage = item.image && (item.image.startsWith('http') || item.image.startsWith('/'));
      const imgSrc = hasImage ? item.image : 'https://via.placeholder.com/50x50/e5e7eb/6b7280?text=🍔';
      
      // Use concatenated strings to avoid template literal issues
      return '<div style="margin: 10px 0; padding: 10px; border-bottom: 1px solid #eee;">' +
             '<table style="width: 100%;">' +
             '<tr>' +
             '<td style="width: 50px; padding-right: 15px; vertical-align: top;">' +
             '<img src="' + imgSrc + '" alt="' + item.name + '" width="50" height="50" style="border-radius: 8px; object-fit: cover;">' +
             '</td>' +
             '<td style="vertical-align: top;">' +
             '<div style="font-weight: bold; color: #333;">' + item.name + '</div>' +
             '<div style="color: #666; font-size: 14px; margin-top: 5px;">' +
             'Quantity: ' + item.quantity + ' × ₦' + item.price.toLocaleString('en-NG') + '<br>' +
             '<strong>₦' + (item.price * item.quantity).toLocaleString('en-NG') + '</strong>' +
             '</div>' +
             '</td>' +
             '</tr>' +
             '</table>' +
             '</div>';
    }).join('');
  };

  // Payment instructions
  const getPaymentInstructions = () => {
    if (orderData.paymentMethod === 'transfer') {
      return '<div style="background: #f0f7ff; padding: 15px; border-radius: 8px; margin: 15px 0;">' +
             '<strong>💳 BANK TRANSFER DETAILS:</strong><br>' +
             'Amount: ' + formatNaira(orderData.total) + '<br>' +
             'Bank: First Bank Nigeria<br>' +
             'Account: 1234567890<br>' +
             'Account Name: QuickBite Restaurant<br>' +
             'Reference: ' + orderData.orderId +
             '</div>';
    } else if (orderData.paymentMethod === 'cash') {
      return '<div style="background: #f0fff0; padding: 15px; border-radius: 8px; margin: 15px 0;">' +
             '<strong>💵 CASH ON DELIVERY:</strong><br>' +
             'Amount: ' + formatNaira(orderData.total) + '<br>' +
             'Pay in cash when your order arrives' +
             '</div>';
    }
    return '<div style="background: #f0fff0; padding: 15px; border-radius: 8px; margin: 15px 0;">' +
           '<strong>✅ PAYMENT SUCCESSFUL:</strong><br>' +
           'Your payment has been processed' +
           '</div>';
  };

  const templateParams = {
    to_name: orderData.customer.name || 'Customer',
    to_email: orderData.customer.email,
    order_id: orderData.orderId,
    order_date: new Date().toLocaleDateString('en-NG', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    customer_name: orderData.customer.name,
    customer_email: orderData.customer.email,
    customer_phone: orderData.customer.phone || 'Not provided',
    delivery_address: `${orderData.customer.address}, ${orderData.customer.city}`,
    items_html: createItemsHTML(orderData.items),
    total_amount: formatNaira(orderData.total),
    payment_method: orderData.paymentMethod.toUpperCase(),
    payment_instructions: getPaymentInstructions(),
    restaurant_phone: '0706-177-7823',
    restaurant_email: 'info@quickbite.com',
    reply_to: orderData.customer.email
  };

  try {
    const response = await emailjs.send(
      'service_g8re61s',
      'template_9tpc5dd',
      templateParams
    );
    
    console.log('Email sent in the fkn chat');
    return response;
  } catch (error) {
        if (error.message.includes('timeout') || error.message.includes('too long')) {
      throw new Error('EMAIL_TIMEOUT: Email service is taking too long. Please try again.');
    }
    console.error('❌ Order email failed:', error.message);
    throw error;
  }
};