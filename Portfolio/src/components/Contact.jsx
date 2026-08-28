export default function Contact() {
    return (
        <section id="contact">
            <div>
                <span>CONTACT</span>

                <h2>Let's build something.</h2>

                <p>
                    Have an idea or want to work together?
                    Send me a message.
                </p>
            </div>

            <form>
                <div>
                    <label htmlFor="name">Name</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Your name"
                    />
                </div>

                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                    />
                </div>

                <div>
                    <label htmlFor="message">Message</label>
                    <textarea
                        id="message"
                        placeholder="Your message..."
                    ></textarea>
                </div>

                <button type="submit">
                    SEND MESSAGE
                </button>
            </form>
        </section>
    );
}