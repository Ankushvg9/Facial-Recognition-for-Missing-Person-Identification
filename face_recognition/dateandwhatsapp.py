# dateandwhatsapp.py
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

def sendmessage(number, name, adhaar, location):
    # 📧 Email configuration
    from_email = "ankushvg9@gmail.com"
    to_email = "recipient_email@example.com"  # change to actual email
    from_password = "sbgd llet rvph bevj"  # See note below

    # 📄 Message content
    subject = f"Missing Person Match Found: {name}"
    body = f"""
    A potential match has been detected by the system.

    Name: {name}
    Aadhar Number: {adhaar}
    Phone Number: {number}
    Location: {location}

    Please take appropriate action.
    """

    # ✉️ Prepare and send the email
    msg = MIMEMultipart()
    msg['From'] = from_email
    msg['To'] = to_email
    msg['Subject'] = subject
    msg.attach(MIMEText(body, 'plain'))

    try:
        server = smtplib.SMTP('smtp.gmail.com', 587)
        server.starttls()
        server.login(from_email, from_password)
        server.send_message(msg)
        server.quit()
        print("✅ Email sent successfully!")
    except Exception as e:
        print(f"❌ Failed to send email: {e}")
