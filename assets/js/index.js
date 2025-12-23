function shareProduct() {
    // Construct the WhatsApp URL
    const whatsappUrl = "https://wa.me/+8801827030233?text= হায় স্যার, আমি এই পন্যটি চাই : " + window.location.href;

    // Open WhatsApp with the generated message
    window.open(whatsappUrl, '_blank').focus();
}