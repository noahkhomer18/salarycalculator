# Salary Calculator

A modern, beautiful salary calculator built with HTML, CSS, and JavaScript featuring a shadcn/ui inspired design. Calculate your earnings across different time periods with real-time updates and comprehensive projections.

## ✨ Features

- **💰 Real-time Calculations**: Calculate hourly, daily, weekly, and monthly rates instantly
- **📈 Long-term Projections**: See your earnings over 5, 10, 20, and 30 years
- **🔄 Dual Input Modes**: Calculate from annual salary or hourly rate
- **🎨 Modern UI**: Clean, responsive design inspired by shadcn/ui
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **⚡ Auto-calculate**: Results update automatically as you type
- **⌨️ Keyboard Support**: Press Enter to calculate
- **✅ Input Validation**: Prevents unrealistic values and provides feedback
- **🎯 Tab Interface**: Easy switching between calculation modes

## 🚀 How to Use

1. **Open** `index.html` in your web browser
2. **Choose** your input method:
   - **Annual Salary tab**: Enter your annual salary
   - **Hourly Rate tab**: Enter your hourly rate
3. **Adjust** hours per week and weeks per year if needed
4. **View** your calculated rates and projections
5. **Switch** between tabs to compare different input methods

## 🧮 Calculations

### Annual Salary Mode
- **Hourly Rate**: Annual salary ÷ (hours per week × weeks per year)
- **Daily Rate**: Hourly rate × 8 hours
- **Weekly Rate**: Annual salary ÷ weeks per year
- **Monthly Rate**: Annual salary ÷ 12 months

### Hourly Rate Mode
- **Annual Salary**: Hourly rate × hours per week × weeks per year
- **Daily Rate**: Hourly rate × 8 hours
- **Weekly Rate**: Hourly rate × hours per week
- **Monthly Rate**: (Hourly rate × hours per week × weeks per year) ÷ 12

### Long-term Projections
- Simple multiplication (no inflation adjustment)
- Shows cumulative earnings over time periods

## ⚠️ Input Limits

- **Annual Salary**: $0 - $200,000
- **Hourly Rate**: $0 - $300
- **Hours per Week**: 1 - 168 (24/7 maximum)
- **Weeks per Year**: 1 - 52

Values exceeding these limits will be automatically adjusted to the maximum allowed value with visual feedback.

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and form validation
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript (ES6+)**: No frameworks, pure functionality
- **Inter Font Family**: Modern typography
- **shadcn/ui Design System**: Consistent component styling

## 📁 File Structure

```
salary-calculator/
├── index.html      # Main HTML file with tab interface
├── styles.css      # CSS styles with shadcn/ui theme
├── script.js       # JavaScript functionality and validation
└── README.md       # Project documentation
```

## 🌐 Browser Support

- **Chrome** (recommended)
- **Firefox**
- **Safari**
- **Edge**

## 🔮 Future Enhancements

- **Tax calculations** with different tax brackets
- **Inflation adjustments** for more accurate long-term projections
- **Retirement planning** tools
- **Salary comparison** features
- **Export functionality** (PDF, CSV)
- **Dark mode toggle**
- **Multiple currency support**
- **Advanced analytics** and insights

## 🎯 Use Cases

- **Job seekers**: Compare hourly vs annual offers
- **Freelancers**: Convert hourly rates to annual projections
- **Contractors**: Calculate total earnings from hourly rates
- **Salary negotiations**: See equivalent rates in different formats
- **Financial planning**: Long-term earning projections

## 🔧 Development

This project is built with vanilla web technologies for maximum compatibility and performance. The modular JavaScript architecture makes it easy to extend with additional features.

---

**Made with ❤️ by Noah Khomer**
